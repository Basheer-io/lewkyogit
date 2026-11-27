import { env } from '$env/dynamic/private';
import { USERNAME_RE } from '$lib/username';
import type { ProfileData, ProfileResult, RateLimit, Repo, FailureKind } from '$lib/types';

const TTL_MS = 10 * 60 * 1000; // explicit 10-minute cache
const MAX_PAGES = 5;
const PER_PAGE = 100;

// Per-process, server-side only.
const cache = new Map<string, { at: number; data: ProfileData }>();

class GhError extends Error {
	constructor(
		public kind: FailureKind,
		message: string,
		public rateLimit: RateLimit
	) {
		super(message);
	}
}

function readRateLimit(res: Response): RateLimit {
	const remaining = res.headers.get('x-ratelimit-remaining');
	const reset = res.headers.get('x-ratelimit-reset');
	return {
		remaining: remaining !== null && remaining !== '' ? Number(remaining) : null,
		resetAt: reset ? new Date(Number(reset) * 1000).toISOString() : null
	};
}

const none: RateLimit = { remaining: null, resetAt: null };

async function gh(path: string): Promise<Response> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'foldmark-app',
		'X-GitHub-Api-Version': '2022-11-28'
	};
	if (env.GITHUB_TOKEN) headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
	try {
		return await fetch(`https://api.github.com${path}`, { headers });
	} catch {
		throw new GhError('network', 'Could not reach GitHub.', none);
	}
}

function failFromStatus(res: Response): GhError {
	const rl = readRateLimit(res);
	if (res.status === 404) return new GhError('not_found', 'No GitHub user with that name.', rl);
	// 403/429 are never retried.
	if (res.status === 403 || res.status === 429)
		return new GhError('rate_limited', 'GitHub rate limit reached.', rl);
	return new GhError('unknown', `GitHub returned status ${res.status}.`, rl);
}

const str = (v: unknown) => (typeof v === 'string' && v ? v : null);
const num = (v: unknown) => (typeof v === 'number' ? v : 0);


type Extras = { pinned: string[] | null; contributions: number | null };
type GqlResponse = {
	data?: {
		user?: {
			pinnedItems?: { nodes?: ({ name?: unknown } | null)[] };
			contributionsCollection?: { contributionCalendar?: { totalContributions?: unknown } };
		} | null;
	};
};

// Pinned repos and contributions are only in GraphQL, which needs a token.
async function fetchExtras(username: string): Promise<Extras> {
	const none: Extras = { pinned: null, contributions: null };
	if (!env.GITHUB_TOKEN) return none;
	try {
		const res = await fetch('https://api.github.com/graphql', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${env.GITHUB_TOKEN}`,
				'Content-Type': 'application/json',
				'User-Agent': 'foldmark-app'
			},
			body: JSON.stringify({
				query:
					'query($login:String!){user(login:$login){pinnedItems(first:6,types:REPOSITORY){nodes{... on Repository{name}}} contributionsCollection{contributionCalendar{totalContributions}}}}',
				variables: { login: username }
			})
		});
		if (!res.ok) return none;
		const j = (await res.json().catch(() => null)) as GqlResponse | null;
		const user = j?.data?.user;
		if (!user) return none;
		const nodes = user.pinnedItems?.nodes;
		const pinned = Array.isArray(nodes)
			? nodes.map((n) => n?.name).filter((n): n is string => typeof n === 'string')
			: null;
		const total = user.contributionsCollection?.contributionCalendar?.totalContributions;
		return { pinned, contributions: typeof total === 'number' ? total : null };
	} catch {
		return none;
	}
}

export async function getProfile(rawUsername: string): Promise<ProfileResult> {
	const username = rawUsername.trim();
	if (!USERNAME_RE.test(username)) {
		return { ok: false, kind: 'invalid', message: 'That is not a valid GitHub username.', rateLimit: none };
	}
	const key = username.toLowerCase();
	const hit = cache.get(key);
	if (hit && Date.now() - hit.at < TTL_MS) return { ok: true, data: hit.data };

	try {
		const userRes = await gh(`/users/${encodeURIComponent(username)}`);
		if (!userRes.ok) throw failFromStatus(userRes);
		let rateLimit = readRateLimit(userRes);

		const u: unknown = await userRes.json().catch(() => null);
		if (!u || typeof u !== 'object' || typeof (u as { login?: unknown }).login !== 'string') {
			throw new GhError('unknown', 'GitHub returned an incomplete profile.', rateLimit);
		}
		const uo = u as Record<string, unknown>;

		const repos: Repo[] = [];
		let partial = false;
		let partialReason: string | null = null;

		for (let page = 1; page <= MAX_PAGES; page++) {
			let res: Response;
			try {
				res = await gh(
					`/users/${encodeURIComponent(username)}/repos?per_page=${PER_PAGE}&sort=pushed&page=${page}`
				);
			} catch {
				partial = true;
				partialReason = 'Network failure while loading repositories.';
				break;
			}
			rateLimit = readRateLimit(res);
			if (!res.ok) {
				partial = true;
				partialReason =
					res.status === 403 || res.status === 429
						? 'Rate limit hit while loading repositories.'
						: `Repository list failed (status ${res.status}).`;
				break;
			}
			const batch: unknown = await res.json().catch(() => null);
			if (!Array.isArray(batch)) {
				partial = true;
				partialReason = 'Repository list was incomplete.';
				break;
			}
			for (const r of batch as Record<string, unknown>[]) {
				if (typeof r?.name !== 'string') continue;
				repos.push({
					name: r.name,
					description: str(r.description),
					url: str(r.html_url) ?? `https://github.com/${username}/${r.name}`,
					stars: num(r.stargazers_count),
					forks: num(r.forks_count),
					language: str(r.language),
					fork: r.fork === true,
					pushedAt: str(r.pushed_at)
				});
			}
			if (batch.length < PER_PAGE) break;
			if (page === MAX_PAGES) {
				partial = true;
				partialReason = `Capped at ${MAX_PAGES * PER_PAGE} repositories.`;
			}
		}

		const counts = new Map<string, number>();
		for (const r of repos) if (!r.fork && r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
		const languages = [...counts.entries()]
			.map(([name, count]) => ({ name, count }))
			.sort((a, b) => b.count - a.count);

		const extras = await fetchExtras(username);

		const data: ProfileData = {
			user: {
				login: uo.login as string,
				name: str(uo.name),
				avatarUrl: str(uo.avatar_url) ?? '',
				bio: str(uo.bio),
				location: str(uo.location),
				company: str(uo.company),
				blog: str(uo.blog),
				url: str(uo.html_url) ?? `https://github.com/${username}`,
				followers: num(uo.followers),
				following: num(uo.following),
				publicRepos: num(uo.public_repos),
				createdAt: str(uo.created_at) ?? ''
			},
			repos,
			languages,
			pinned: extras.pinned,
			contributions: extras.contributions,
			partial,
			partialReason,
			fetchedAt: new Date().toISOString(),
			rateLimit
		};
		cache.set(key, { at: Date.now(), data });
		return { ok: true, data };
	} catch (e) {
		if (e instanceof GhError) return { ok: false, kind: e.kind, message: e.message, rateLimit: e.rateLimit };
		return { ok: false, kind: 'unknown', message: 'Something went wrong.', rateLimit: none };
	}
}
