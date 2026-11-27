import { TEMPLATES, type Font, type TemplateId } from './templates';
import type { ProfileData, Repo } from './types';

export const SECTIONS = ['about', 'stats', 'languages', 'projects', 'links'] as const;
export type Section = (typeof SECTIONS)[number];

export type PortfolioConfig = {
	template: TemplateId;
	bg: string;
	fg: string;
	ac: string;
	font: Font;
	name: string;
	bio: string;
	repos: string[];
	hidden: Section[];
	x: string;
	linkedin: string;
	site: string;
};

const HEX = /^#[0-9a-f]{6}$/i;
const FONTS: Font[] = ['sans', 'serif', 'mono'];

const hex = (v: string | null, fallback: string) => (v && HEX.test(v) ? v : fallback);
const url = (v: string | null) => (v && /^https?:\/\/\S+$/i.test(v) && v.length <= 200 ? v : '');
const text = (v: string | null, max: number) => (v ?? '').slice(0, max);

export function defaultConfig(id: TemplateId = 'minimal'): PortfolioConfig {
	const t = TEMPLATES.find((x) => x.id === id) ?? TEMPLATES[0];
	return {
		template: t.id,
		...t.defaults,
		name: '',
		bio: '',
		repos: [],
		hidden: [],
		x: '',
		linkedin: '',
		site: ''
	};
}

export function parseConfig(sp: URLSearchParams): PortfolioConfig {
	const t = TEMPLATES.find((x) => x.id === sp.get('t'));
	const base = defaultConfig(t?.id);
	const font = sp.get('f') as Font | null;
	return {
		...base,
		bg: hex(sp.get('bg'), base.bg),
		fg: hex(sp.get('fg'), base.fg),
		ac: hex(sp.get('ac'), base.ac),
		font: font && FONTS.includes(font) ? font : base.font,
		name: text(sp.get('n'), 80),
		bio: text(sp.get('b'), 400),
		repos: (sp.get('r') ?? '').split(',').filter(Boolean).slice(0, 6),
		hidden: (sp.get('h') ?? '').split(',').filter((s): s is Section => (SECTIONS as readonly string[]).includes(s)),
		x: url(sp.get('x')),
		linkedin: url(sp.get('li')),
		site: url(sp.get('web'))
	};
}

export function toParams(c: PortfolioConfig): URLSearchParams {
	const base = defaultConfig(c.template);
	const p = new URLSearchParams({ t: c.template });
	if (c.bg !== base.bg) p.set('bg', c.bg);
	if (c.fg !== base.fg) p.set('fg', c.fg);
	if (c.ac !== base.ac) p.set('ac', c.ac);
	if (c.font !== base.font) p.set('f', c.font);
	if (c.name) p.set('n', c.name);
	if (c.bio) p.set('b', c.bio);
	if (c.repos.length) p.set('r', c.repos.join(','));
	if (c.hidden.length) p.set('h', c.hidden.join(','));
	if (c.x) p.set('x', c.x);
	if (c.linkedin) p.set('li', c.linkedin);
	if (c.site) p.set('web', c.site);
	return p;
}

/** Readable text colour for a given background hex. */
export function onColor(h: string): string {
	const n = parseInt(h.slice(1), 16);
	const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
	return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#191919' : '#ffffff';
}

export function resolve(d: ProfileData, c: PortfolioConfig) {
	const u = d.user;
	const byName = new Map(d.repos.map((r) => [r.name, r]));
	const pick = (names: string[]) => names.map((n) => byName.get(n)).filter((r): r is Repo => !!r);

	let projects = pick(c.repos);
	if (!projects.length && d.pinned?.length) projects = pick(d.pinned);
	if (!projects.length) {
		projects = d.repos
			.filter((r) => !r.fork)
			.sort((a, b) => b.stars - a.stars)
			.slice(0, 6);
	}

	const links: { label: string; href: string }[] = [{ label: 'GitHub', href: u.url }];
	if (c.x) links.push({ label: 'X', href: c.x });
	if (c.linkedin) links.push({ label: 'LinkedIn', href: c.linkedin });
	const site = c.site || (u.blog && /^https?:\/\//i.test(u.blog) ? u.blog : '');
	if (site) links.push({ label: 'Website', href: site });

	return {
		name: c.name || u.name || u.login,
		bio: c.bio || u.bio || '',
		login: u.login,
		avatar: u.avatarUrl,
		location: u.location,
		projects,
		links,
		languages: d.languages,
		repos: u.publicRepos,
		followers: u.followers,
		following: u.following,
		stars: d.repos.filter((r) => !r.fork).reduce((s, r) => s + r.stars, 0),
		contributions: d.contributions,
		featuredSource: c.repos.length ? 'chosen' : d.pinned?.length ? 'pinned' : 'top by stars',
		show: (s: Section) => !c.hidden.includes(s)
	};
}
export type Resolved = ReturnType<typeof resolve>;
