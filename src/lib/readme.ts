import type { ProfileData } from './types';

export type ReadmeOptions = {
	template: 'minimal' | 'detailed';
	stats: boolean;
	languages: boolean;
	topRepos: number;
};

export function buildReadme(d: ProfileData, o: ReadmeOptions): string {
	const u = d.user;
	const out: string[] = [];
	out.push(`# ${u.name ?? u.login}`);
	if (u.bio) out.push(u.bio);

	if (o.template === 'detailed') {
		const facts = [
			u.location && `Location: ${u.location}`,
			u.company && `Company: ${u.company}`,
			u.blog && `Web: ${u.blog}`
		].filter(Boolean) as string[];
		if (facts.length) out.push(facts.map((f) => `- ${f}`).join('\n'));
	}

	if (o.stats) {
		out.push(
			`**${u.publicRepos}** public repos · **${u.followers}** followers · **${u.following}** following`
		);
	}

	if (o.languages && d.languages.length) {
		const top = d.languages.slice(0, o.template === 'detailed' ? 8 : 5);
		out.push('## Languages\n\n' + top.map((l) => `- ${l.name} (${l.count})`).join('\n'));
	}

	if (o.topRepos > 0) {
		const top = d.repos
			.filter((r) => !r.fork)
			.sort((a, b) => b.stars - a.stars)
			.slice(0, o.topRepos);
		if (top.length) {
			out.push(
				'## Projects\n\n' +
					top
						.map((r) => `- [${r.name}](${r.url})${r.stars ? ` ★ ${r.stars}` : ''}${r.description ? ` — ${r.description}` : ''}`)
						.join('\n')
			);
		}
	}
	return out.join('\n\n') + '\n';
}
