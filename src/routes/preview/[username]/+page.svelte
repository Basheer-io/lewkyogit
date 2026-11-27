<script lang="ts">
	import { buildReadme, type ReadmeOptions } from '$lib/readme';

	let { data } = $props();

	let template = $state<ReadmeOptions['template']>('minimal');
	let stats = $state(true);
	let languages = $state(true);
	let topRepos = $state(3);
	let status = $state('');

	const markdown = $derived(
		data.result.ok ? buildReadme(data.result.data, { template, stats, languages, topRepos }) : ''
	);

	async function copy() {
		try {
			await navigator.clipboard.writeText(markdown);
			status = 'Markdown copied.';
		} catch {
			status = 'Copy failed. Select the text and copy it manually.';
		}
	}

	function download() {
		const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown' }));
		const a = document.createElement('a');
		a.href = url;
		a.download = 'README.md';
		a.click();
		URL.revokeObjectURL(url);
		status = 'README.md downloaded.';
	}

	const fmt = (iso: string | null) => (iso ? new Date(iso).toLocaleString() : 'unknown');
</script>

<svelte:head>
	<title>{data.username} — README preview</title>
</svelte:head>

{#if !data.result.ok}
	<section class="wrap fail">
		<p class="label">Error / {data.result.kind}</p>
		<h1>{data.result.message}</h1>
		{#if data.result.kind === 'rate_limited'}
			<p class="mono">
				Resets at: {fmt(data.result.rateLimit.resetAt)}
			</p>
			<p>Set an optional <code>GITHUB_TOKEN</code> on the server to raise the limit.</p>
		{/if}
		<a class="btn" href="/">Try another username</a>
	</section>
{:else}
	{@const d = data.result.data}
	<section class="wrap">
		<header class="who">
			{#if d.user.avatarUrl}
				<img src={d.user.avatarUrl} alt="" width="96" height="96" />
			{/if}
			<div>
				<p class="label">Profile / real GitHub data</p>
				<h1>{d.user.name ?? d.user.login}</h1>
				<p class="mono meta">
					@{d.user.login} · {d.user.publicRepos} repos · {d.user.followers} followers · {d.user.following} following
				</p>
				{#if d.user.bio}<p>{d.user.bio}</p>{/if}
				<p><a href="/portfolio/{d.user.login}">Open portfolio builder →</a></p>
			</div>
		</header>

		{#if d.partial}
			<p class="notice" role="status">
				Partial data: {d.partialReason} Loaded {d.repos.length} repositories.
			</p>
		{/if}

		<div class="studio">
			<form class="controls" aria-label="README options" onsubmit={(e) => e.preventDefault()}>
				<fieldset>
					<legend class="label">Template</legend>
					<label><input type="radio" bind:group={template} value="minimal" /> Minimal</label>
					<label><input type="radio" bind:group={template} value="detailed" /> Detailed</label>
				</fieldset>
				<fieldset>
					<legend class="label">Sections</legend>
					<label><input type="checkbox" bind:checked={stats} /> Stats line</label>
					<label><input type="checkbox" bind:checked={languages} /> Languages</label>
					<label>
						Top repositories: <span class="mono">{topRepos}</span>
						<input type="range" min="0" max="8" bind:value={topRepos} />
					</label>
				</fieldset>
				<div class="actions">
					<button class="btn primary" type="button" onclick={copy}>Copy</button>
					<button class="btn" type="button" onclick={download}>Download</button>
				</div>
				<p class="status" role="status">{status}</p>
			</form>

			<div class="out">
				<p class="label">README.md</p>
				<!-- Scrollable region must be keyboard-focusable so keyboard users can scroll it. -->
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre tabindex="0"><code>{markdown}</code></pre>
			</div>
		</div>

		<p class="label foot-note">
			Languages = count of non-fork repos by primary language, not lines of code. Contribution activity is
			not implemented. Fetched {fmt(d.fetchedAt)}; cached up to 10 minutes.
			{#if d.rateLimit.remaining !== null}API calls left: {d.rateLimit.remaining}, resets {fmt(d.rateLimit.resetAt)}.{/if}
		</p>
	</section>
{/if}

<style>
	.wrap {
		padding: clamp(1.5rem, 5vw, 4rem) var(--gutter) 0;
	}
	.fail h1,
	.who h1 {
		font-size: clamp(2rem, 5vw, 3.5rem);
		letter-spacing: -0.02em;
		margin: 0.25rem 0;
	}
	.who {
		display: flex;
		gap: 1.5rem;
		align-items: flex-start;
		flex-wrap: wrap;
	}
	.who img {
		border: 1px solid var(--line);
		border-radius: var(--radius);
	}
	.meta {
		color: var(--cream-dim);
		font-size: 0.9rem;
	}
	.notice {
		border: 1px solid var(--burgundy-lift);
		background: var(--burgundy-deep);
		padding: 0.75rem 1rem;
		margin: 1.5rem 0 0;
	}
	.studio {
		display: grid;
		grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
		gap: 2rem;
		margin-top: 2rem;
		border-top: 1px solid var(--line);
		padding-top: 2rem;
	}
	fieldset {
		border: 0;
		padding: 0;
		margin: 0 0 1.5rem;
		display: grid;
		gap: 0.25rem;
	}
	.controls label {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 44px;
		flex-wrap: wrap;
	}
	input[type='radio'],
	input[type='checkbox'] {
		width: 20px;
		height: 20px;
		accent-color: var(--burgundy-lift);
	}
	input[type='range'] {
		width: 100%;
		accent-color: var(--burgundy-lift);
	}
	.actions {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
	}
	.status {
		min-height: 1.5rem;
		color: var(--cream-dim);
		font-size: 0.9rem;
	}
	pre {
		margin: 0.5rem 0 0;
		padding: 1rem;
		background: var(--coal-2);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		overflow: auto;
		max-height: 70vh;
		font-family: var(--font-mono);
		font-size: 0.875rem;
		white-space: pre-wrap;
		word-break: break-word;
	}
	.foot-note {
		margin-top: 2rem;
		max-width: 70ch;
		text-transform: none;
		letter-spacing: 0.02em;
	}
	@media (max-width: 800px) {
		.studio {
			grid-template-columns: 1fr;
		}
	}
</style>
