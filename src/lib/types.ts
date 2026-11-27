export type RateLimit = { remaining: number | null; resetAt: string | null };

export type Repo = {
	name: string;
	description: string | null;
	url: string;
	stars: number;
	forks: number;
	language: string | null;
	fork: boolean;
	pushedAt: string | null;
};

export type ProfileData = {
	user: {
		login: string;
		name: string | null;
		avatarUrl: string;
		bio: string | null;
		location: string | null;
		company: string | null;
		blog: string | null;
		url: string;
		followers: number;
		following: number;
		publicRepos: number;
		createdAt: string;
	};
	repos: Repo[];
	/** Count of non-fork repos by primary language (not bytes of code). */
	languages: { name: string; count: number }[];
	/** Pinned repo names. null = not available (needs GITHUB_TOKEN). */
	pinned: string[] | null;
	/** Contributions in the last 12 months. null = not available (needs GITHUB_TOKEN). */
	contributions: number | null;
	partial: boolean;
	partialReason: string | null;
	fetchedAt: string;
	rateLimit: RateLimit;
};

export type FailureKind = 'invalid' | 'not_found' | 'rate_limited' | 'network' | 'unknown';

export type ProfileResult =
	| { ok: true; data: ProfileData }
	| { ok: false; kind: FailureKind; message: string; rateLimit: RateLimit };
