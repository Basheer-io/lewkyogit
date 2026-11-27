<script lang="ts">
	import { untrack } from 'svelte';
	import { replaceState } from '$app/navigation';
	import { TEMPLATES, FONT_STACKS, type Font } from '$lib/templates';
	import {
		SECTIONS,
		parseConfig,
		toParams,
		resolve,
		onColor,
		defaultConfig,
		type PortfolioConfig,
		type Section
	} from '$lib/portfolio';
	import Minimal from '$lib/components/templates/Minimal.svelte';
	import Terminal from '$lib/components/templates/Terminal.svelte';
	import Retro from '$lib/components/templates/Retro.svelte';
	import Editorial from '$lib/components/templates/Editorial.svelte';
	import Experimental from '$lib/components/templates/Experimental.svelte';

	let { data } = $props();

	// Initial config comes from the URL once; after that the editor owns it.
	const params = untrack(() => new URLSearchParams(data.search));
	const viewOnly = params.get('view') === '1';

	const components = { minimal: Minimal, terminal: Terminal, retro: Retro, editorial: Editorial, experimental: Experimental };

	let cfg = $state<PortfolioConfig>(parseConfig(params));
	let device = $state<'desktop' | 'mobile'>('desktop');
	let status = $state('');

	const Tpl = $derived(components[cfg.template]);
	const resolved = $derived(data.result.ok ? resolve(data.result.data, cfg) : null);
	const qs = $derived(toParams(cfg).toString());
	const style = $derived(
		`--pbg:${cfg.bg};--pfg:${cfg.fg};--pac:${cfg.ac};--pon:${onColor(cfg.ac)};font-family:${FONT_STACKS[cfg.font]};background:${cfg.bg};color:${cfg.fg}`
	);
	const chooseable = $derived(
		data.result.ok ? data.result.data.repos.filter((r) => !r.fork).sort((a, b) => b.stars - a.stars).slice(0, 30) : []
	);

	// Keep the address bar in sync so the URL is always the shareable config.
	$effect(() => {
		if (viewOnly) return;
		try {
			replaceState('?' + qs, {});
		} catch {
			/* router not ready yet */
		}
	});

	function chooseTemplate(id: PortfolioConfig['template']) {
		const d = defaultConfig(id);
		cfg.template = id;
		cfg.bg = d.bg;
		cfg.fg = d.fg;
		cfg.ac = d.ac;
		cfg.font = d.font;
	}
	function toggleSection(s: Section) {
		cfg.hidden = cfg.hidden.includes(s) ? cfg.hidden.filter((x) => x !== s) : [...cfg.hidden, s];
	}
	function toggleRepo(name: string) {
		if (cfg.repos.includes(name)) cfg.repos = cfg.repos.filter((n) => n !== name);
		else if (cfg.repos.length < 6) cfg.repos = [...cfg.repos, name];
	}
	async function copyLink(viewMode: boolean) {
		const u = new URL(location.href);
		u.search = qs + (viewMode ? '&view=1' : '');
		try {
			await navigator.clipboard.writeText(u.toString());
			status = viewMode ? 'Public view link copied.' : 'Editor link copied.';
		} catch {
			status = 'Copy failed. Copy the address bar instead.';
		}
	}
	function exportJson() {
		if (!resolved) return;
		const out = {
			config: cfg,
			profile: { login: resolved.login, name: resolved.name, bio: resolved.bio },
			projects: resolved.projects.map((p) => ({ name: p.name, url: p.url, stars: p.stars, language: p.language })),
			links: resolved.links
		};
		const url = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }));
		const a = document.createElement('a');
		a.href = url;
		a.download = `${resolved.login}-portfolio.json`;
		a.click();
		URL.revokeObjectURL(url);
		status = 'Portfolio JSON downloaded.';
	}
	const fmt = (iso: string | null) => (iso ? new Date(iso).toLocaleString() : 'unknown');
</script>

<svelte:head>
	<title>{data.username} — portfolio</title>
</svelte:head>

{#if !data.result.ok}
	<section class="fail">
		<p class="label">Error / {data.result.kind}</p>
		<h1>{data.result.message}</h1>
		{#if data.result.kind === 'rate_limited'}
			<p class="mono">Resets at: {fmt(data.result.rateLimit.resetAt)}</p>
		{/if}
		<a class="btn" href="/">Try another username</a>
	</section>
{:else if viewOnly}
	<div class="stage full" {style}><Tpl r={resolved!} /></div>
{:else}
	{#if data.result.data.partial}
		<p class="notice" role="status">Partial data: {data.result.data.partialReason}</p>
	{/if}
	{#if data.result.data.pinned === null}
		<p class="notice" role="status">
			Pinned repositories and contributions are Not available: set GITHUB_TOKEN on the server.
		</p>
	{/if}

	<div class="editor">
		<form class="panel" aria-label="Portfolio options" onsubmit={(e) => e.preventDefault()}>
			<fieldset>
				<legend class="label">Template</legend>
				{#each TEMPLATES as t}
					<label>
						<input type="radio" name="tpl" checked={cfg.template === t.id} onchange={() => chooseTemplate(t.id)} />
						{t.name}
					</label>
				{/each}
			</fieldset>

			<fieldset>
				<legend class="label">Colours and type</legend>
				<label>Background <input type="color" bind:value={cfg.bg} /></label>
				<label>Text <input type="color" bind:value={cfg.fg} /></label>
				<label>Accent <input type="color" bind:value={cfg.ac} /></label>
				<label>
					Font
					<select bind:value={cfg.font}>
						{#each ['sans', 'serif', 'mono'] as f}<option value={f as Font}>{f}</option>{/each}
					</select>
				</label>
			</fieldset>

			<fieldset>
				<legend class="label">Profile</legend>
				<label class="col">Name <input type="text" bind:value={cfg.name} placeholder={data.result.data.user.name ?? data.result.data.user.login} maxlength="80" /></label>
				<label class="col">Bio <textarea bind:value={cfg.bio} rows="3" maxlength="400" placeholder={data.result.data.user.bio ?? ''}></textarea></label>
				<label class="col">X URL <input type="url" bind:value={cfg.x} placeholder="https://x.com/you" /></label>
				<label class="col">LinkedIn URL <input type="url" bind:value={cfg.linkedin} placeholder="https://linkedin.com/in/you" /></label>
				<label class="col">Website URL <input type="url" bind:value={cfg.site} placeholder="https://example.com" /></label>
			</fieldset>

			<fieldset>
				<legend class="label">Sections</legend>
				{#each SECTIONS as s}
					<label><input type="checkbox" checked={!cfg.hidden.includes(s)} onchange={() => toggleSection(s)} /> {s}</label>
				{/each}
			</fieldset>

			<fieldset>
				<legend class="label">Featured repos ({cfg.repos.length}/6)</legend>
				<p class="hint">None chosen: uses {resolved?.featuredSource}.</p>
				{#each chooseable as r}
					<label>
						<input
							type="checkbox"
							checked={cfg.repos.includes(r.name)}
							disabled={!cfg.repos.includes(r.name) && cfg.repos.length >= 6}
							onchange={() => toggleRepo(r.name)}
						/>
						{r.name} <span class="hint">★ {r.stars}</span>
					</label>
				{/each}
			</fieldset>

			<div class="actions">
				<button class="btn" type="button" onclick={() => copyLink(false)}>Copy editor link</button>
				<button class="btn primary" type="button" onclick={() => copyLink(true)}>Copy public link</button>
				<button class="btn" type="button" onclick={exportJson}>Export JSON</button>
				<button class="btn" type="button" onclick={() => { cfg = defaultConfig(cfg.template); }}>Reset</button>
			</div>
			<p class="hint" role="status">{status}</p>
			<p class="hint">Settings live in the URL. Nothing is saved on a server; publishing is not implemented.</p>
			<p><a href="/preview/{data.username}">README builder for this user →</a></p>
		</form>

		<div class="previewcol">
			<div class="toggle" role="group" aria-label="Preview width">
				<button class="btn" type="button" aria-pressed={device === 'desktop'} onclick={() => (device = 'desktop')}>Desktop</button>
				<button class="btn" type="button" aria-pressed={device === 'mobile'} onclick={() => (device = 'mobile')}>Mobile</button>
			</div>
			<div class="stage" class:mobile={device === 'mobile'} {style}>
				<Tpl r={resolved!} />
			</div>
		</div>
	</div>
{/if}

<style>
	.fail {
		padding: 3rem var(--gutter);
	}
	.notice {
		margin: 1rem var(--gutter) 0;
		padding: 0.6rem 1rem;
		border: 1px solid var(--burgundy-lift);
		background: var(--burgundy-deep);
	}
	.editor {
		display: grid;
		grid-template-columns: minmax(16rem, 22rem) minmax(0, 1fr);
		gap: 1.5rem;
		padding: 1.5rem var(--gutter) 0;
		align-items: start;
	}
	.panel {
		border: 1px solid var(--line);
		padding: 1rem;
		max-height: 85vh;
		overflow: auto;
	}
	fieldset {
		border: 0;
		margin: 0 0 1.25rem;
		padding: 0;
		display: grid;
		gap: 0.15rem;
	}
	label {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 44px;
	}
	label.col {
		flex-direction: column;
		align-items: stretch;
		gap: 0.25rem;
		min-height: 0;
		margin-bottom: 0.5rem;
	}
	input[type='text'],
	input[type='url'],
	textarea,
	select {
		min-height: 44px;
		background: var(--coal-2);
		color: var(--cream);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		padding: 0 0.6rem;
		font: inherit;
	}
	textarea {
		padding: 0.5rem 0.6rem;
	}
	input[type='color'] {
		width: 44px;
		height: 44px;
		padding: 0;
		border: 1px solid var(--line);
		background: none;
	}
	input[type='radio'],
	input[type='checkbox'] {
		width: 20px;
		height: 20px;
		accent-color: var(--burgundy-lift);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.hint {
		font-size: 0.8rem;
		color: var(--cream-mute);
		margin: 0.25rem 0;
	}
	.toggle {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
	}
	.toggle .btn[aria-pressed='true'] {
		background: var(--cream);
		color: var(--coal);
	}
	.stage {
		border: 1px solid var(--line);
		min-height: 24rem;
		overflow: auto;
		margin-inline: auto;
	}
	.stage.mobile {
		max-width: 390px;
	}
	.stage.full {
		border: 0;
		min-height: 100vh;
	}
	@media (max-width: 900px) {
		.editor {
			grid-template-columns: 1fr;
		}
		.panel {
			max-height: none;
		}
	}
</style>
