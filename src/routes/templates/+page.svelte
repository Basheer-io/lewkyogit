<script lang="ts">
	import { TEMPLATES } from '$lib/templates';
	import { USERNAME_RE } from '$lib/username';

	let q = $state('');
	let cat = $state('All');
	let username = $state('');

	const cats = ['All', ...new Set(TEMPLATES.map((t) => t.category))];
	const list = $derived(
		TEMPLATES.filter(
			(t) => (cat === 'All' || t.category === cat) && `${t.name} ${t.description}`.toLowerCase().includes(q.trim().toLowerCase())
		)
	);
	const user = $derived(username.trim().replace(/^@/, ''));
	const valid = $derived(USERNAME_RE.test(user));
</script>

<svelte:head><title>Templates</title></svelte:head>

<section class="wrap">
	<p class="label">Gallery / {TEMPLATES.length} built-in templates</p>
	<h1>Pick a layout.</h1>

	<div class="tools">
		<label>
			<span class="label">GitHub username (to open a live preview)</span>
			<input type="text" bind:value={username} placeholder="torvalds" autocomplete="off" spellcheck="false" />
		</label>
		<label>
			<span class="label">Search</span>
			<input type="search" bind:value={q} placeholder="terminal, serif…" />
		</label>
		<div role="group" aria-label="Category">
			<span class="label">Category</span>
			<div class="cats">
				{#each cats as c}
					<button class="btn" type="button" aria-pressed={cat === c} onclick={() => (cat = c)}>{c}</button>
				{/each}
			</div>
		</div>
	</div>

	<p class="status" role="status">{list.length} template{list.length === 1 ? '' : 's'} shown.</p>

	<ul class="grid">
		{#each list as t}
			<li class="card">
				<div class="wire" data-t={t.id} aria-hidden="true"><i></i><i></i><i></i><i></i></div>
				<p class="label">{t.category}</p>
				<h2>{t.name}</h2>
				<p>{t.description}</p>
				{#if valid}
					<a class="btn primary" href="/portfolio/{encodeURIComponent(user)}?t={t.id}">Preview as @{user}</a>
				{:else}
					<span class="btn" aria-disabled="true">Enter a username above</span>
				{/if}
			</li>
		{:else}
			<li>No templates match.</li>
		{/each}
	</ul>
	<p class="label note">Built-in templates only. Community submissions and paid listings are not implemented.</p>
</section>

<style>
	.wrap {
		padding: clamp(1.5rem, 5vw, 4rem) var(--gutter) 0;
	}
	h1 {
		font-size: clamp(2.5rem, 7vw, 5rem);
		letter-spacing: -0.03em;
		margin: 0.5rem 0 2rem;
	}
	.tools {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: 1rem 2rem;
		align-items: end;
	}
	label {
		display: grid;
		gap: 0.25rem;
	}
	input {
		min-height: 44px;
		padding: 0 0.75rem;
		background: var(--coal-2);
		color: var(--cream);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		font: inherit;
	}
	.cats {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.cats .btn[aria-pressed='true'] {
		background: var(--cream);
		color: var(--coal);
	}
	.status {
		color: var(--cream-mute);
		margin: 1.5rem 0 0.5rem;
	}
	.grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
		gap: 1.5rem;
	}
	.card {
		border: 1px solid var(--line);
		padding: 1rem;
		display: grid;
		gap: 0.5rem;
		align-content: start;
	}
	.card h2 {
		margin: 0;
	}
	.card p {
		margin: 0;
	}
	.card .btn[aria-disabled='true'] {
		opacity: 0.6;
		cursor: not-allowed;
	}
	.note {
		margin: 2rem 0 0;
	}

	/* abstract layout thumbnails: shapes only, no data */
	.wire {
		height: 7rem;
		border: 1px solid var(--line);
		background: var(--coal-2);
		display: grid;
		gap: 6px;
		padding: 8px;
	}
	.wire i {
		display: block;
		background: color-mix(in srgb, var(--cream) 30%, transparent);
	}
	.wire[data-t='minimal'] {
		grid-template-columns: 1fr;
		padding-inline: 30%;
	}
	.wire[data-t='terminal'] i {
		height: 6px;
		align-self: start;
		background: var(--burgundy-lift);
	}
	.wire[data-t='terminal'] i:nth-child(even) {
		width: 60%;
		background: color-mix(in srgb, var(--cream) 40%, transparent);
	}
	.wire[data-t='retro'] {
		grid-template-columns: 1fr 1fr;
	}
	.wire[data-t='retro'] i {
		background: transparent;
		border: 3px solid var(--cream);
		box-shadow: 3px 3px 0 var(--burgundy);
	}
	.wire[data-t='editorial'] {
		grid-template-columns: 2fr 1fr;
	}
	.wire[data-t='editorial'] i:first-child {
		grid-row: span 3;
	}
	.wire[data-t='experimental'] {
		grid-template-columns: repeat(6, 1fr);
	}
	.wire[data-t='experimental'] i:nth-child(1) {
		grid-column: 1 / 5;
		background: var(--burgundy);
	}
	.wire[data-t='experimental'] i:nth-child(2) {
		grid-column: 5 / 7;
	}
	.wire[data-t='experimental'] i:nth-child(3) {
		grid-column: 2 / 4;
	}
	.wire[data-t='experimental'] i:nth-child(4) {
		grid-column: 4 / 7;
	}
</style>
