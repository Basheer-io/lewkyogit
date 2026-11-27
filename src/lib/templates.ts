export type Font = 'sans' | 'serif' | 'mono';
export type TemplateId = 'minimal' | 'terminal' | 'retro' | 'editorial' | 'experimental';

export type TemplateDef = {
	id: TemplateId;
	name: string;
	category: string;
	description: string;
	defaults: { bg: string; fg: string; ac: string; font: Font };
};

export const TEMPLATES: TemplateDef[] = [
	{
		id: 'minimal',
		name: 'Minimal',
		category: 'Clean',
		description: 'One quiet column. Avatar, short bio, numbers, a plain list of projects.',
		defaults: { bg: '#F1E8D8', fg: '#191919', ac: '#70283F', font: 'sans' }
	},
	{
		id: 'terminal',
		name: 'Terminal',
		category: 'Technical',
		description: 'Shell prompt layout: whoami, ls of projects, cat of stats. Monospace throughout.',
		defaults: { bg: '#191919', fg: '#F1E8D8', ac: '#8A3550', font: 'mono' }
	},
	{
		id: 'retro',
		name: 'Retro pixel',
		category: 'Playful',
		description: 'Chunky borders, hard offset shadows and boxed panels in a pixel-game spirit.',
		defaults: { bg: '#191919', fg: '#F1E8D8', ac: '#70283F', font: 'mono' }
	},
	{
		id: 'editorial',
		name: 'Editorial',
		category: 'Print',
		description: 'Magazine layout: oversized serif name, a side column of facts, numbered projects.',
		defaults: { bg: '#F1E8D8', fg: '#191919', ac: '#70283F', font: 'serif' }
	},
	{
		id: 'experimental',
		name: 'Experimental dark',
		category: 'Experimental',
		description: 'Asymmetric grid, outlined oversized handle, staggered project blocks.',
		defaults: { bg: '#191919', fg: '#F1E8D8', ac: '#70283F', font: 'sans' }
	}
];

export const FONT_STACKS: Record<Font, string> = {
	sans: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
	serif: "Georgia, 'Times New Roman', serif",
	mono: "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace"
};
