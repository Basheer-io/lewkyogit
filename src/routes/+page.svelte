<script lang="ts">
	import { goto } from '$app/navigation';
	import { USERNAME_RE } from '$lib/username';
	import { TEMPLATES } from '$lib/templates';

	let username = $state('');
	let error = $state<{ id: string; msg: string } | null>(null);

	function go(target: 'preview' | 'portfolio', id: string) {
		const u = username.trim().replace(/^@/, '');
		if (!USERNAME_RE.test(u)) {
			error = {
				id,
				msg: 'Enter a valid GitHub username: letters, numbers, single hyphens, max 39 characters.'
			};
			return;
		}
		error = null;
		goto(`/${target}/${encodeURIComponent(u)}`);
	}

	const steps = [
		['01', 'Type a username', 'Public profile, repositories and languages are fetched from GitHub on the server.'],
		['02', 'Pick a template', 'Five portfolio layouts and two README layouts, all rendered with the real data.'],
		['03', 'Customise', 'Colours, type, sections, featured repos and links. Changes show live.'],
		['04', 'Take it with you', 'Copy or download the README. Share the portfolio as a link that stores its settings in the URL.']
	];

	const faq = [
		['Is it free?', 'Yes. It is open source under the MIT license, and there are no plans or paywalls.'],
		['Do I need to sign in?', 'No. There are no accounts. Everything runs from a public GitHub username.'],
		['Does it change my GitHub?', 'Never. Nothing is published for you. You copy or download the Markdown and add it yourself.'],
		['Is the data live?', 'It is fetched when you open a page and cached on the server for up to 10 minutes.'],
		['Why do some numbers say Not available?', 'Pinned repositories and contribution counts need a GitHub token on the server. Without one they are shown as unavailable, never guessed.'],
		['Where is my portfolio saved?', 'Nowhere. Your settings live in the link. Server-side saving and publishing are not built yet.']
	];
</script>

<svelte:head>
	<title>Turn a GitHub profile into a README and a portfolio</title>
</svelte:head>

{#snippet lookup(id: string)}
	<form
		onsubmit={(e) => {
			e.preventDefault();
			go('preview', id);
		}}
		novalidate
	>
		<label for={id} class="label">GitHub username</label>
		<div class="row">
			<input
				{id}
				name="username"
				bind:value={username}
				autocomplete="off"
				autocapitalize="off"
				spellcheck="false"
				placeholder="torvalds"
				aria-invalid={error?.id === id ? 'true' : undefined}
				aria-describedby={error?.id === id ? `${id}-err` : undefined}
			/>
			<button class="btn primary" type="submit">README</button>
			<button class="btn" type="button" onclick={() => go('portfolio', id)}>Portfolio</button>
		</div>
		<p id="{id}-err" class="err" role="alert">{error?.id === id ? error.msg : ''}</p>
	</form>
{/snippet}

<section class="hero">
	<div class="lead">
		<p class="label">01 / Start</p>
		<h1>Your GitHub,<br />set in type.</h1>
		<p class="sub">A README and a portfolio built from the work you already pushed.</p>
		{@render lookup('u-hero')}
	</div>
	<aside class="side" aria-label="What you get">
		<p class="label">What you get</p>
		<ul>
			<li><span class="mono n">README</span> Markdown with stats, languages and top repos</li>
			<li><span class="mono n">SITE</span> A portfolio in one of five layouts</li>
			<li><span class="mono n">LINK</span> A shareable URL that carries your settings</li>
		</ul>
	</aside>
</section>

<section class="block" aria-labelledby="how">
	<p class="label">02 / Process</p>
	<h2 id="how">From one username to everything.</h2>
	<ol class="steps">
		{#each steps as [n, title, text]}
			<li>
				<span class="mono n">{n}</span>
				<div><h3>{title}</h3><p>{text}</p></div>
			</li>
		{/each}
	</ol>
</section>

<section class="block" aria-labelledby="tpl">
	<p class="label">03 / Templates</p>
	<h2 id="tpl">Five portfolio layouts.</h2>
	<ul class="tpls">
		{#each TEMPLATES as t}
			<li>
				<p class="label">{t.category}</p>
				<h3>{t.name}</h3>
				<p>{t.description}</p>
			</li>
		{/each}
	</ul>
	<p><a class="btn" href="/templates">Open the gallery</a></p>
</section>

<section class="block" aria-labelledby="faq">
	<p class="label">04 / Questions</p>
	<h2 id="faq">Straight answers.</h2>
	<div class="faq">
		{#each faq as [q, a]}
			<details>
				<summary>{q}</summary>
				<p>{a}</p>
			</details>
		{/each}
	</div>
</section>

<section class="block close" aria-labelledby="go">
	<p class="label">05 / Go</p>
	<h2 id="go">Your whole profile, from one username.</h2>
	{@render lookup('u-close')}
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
		gap: clamp(2rem, 6vw, 6rem);
		padding: clamp(2rem, 8vw, 6rem) var(--gutter) 0;
		align-items: end;
	}
	h1 {
		font-size: clamp(2.5rem, 8vw, 6.5rem);
		line-height: 0.98;
		letter-spacing: -0.03em;
		margin: 1rem 0 1rem;
		font-weight: 700;
	}
	.sub {
		color: var(--cream-dim);
		max-width: 36ch;
		margin: 0 0 2.5rem;
	}
	.row {
		display: flex;
		gap: 0.75rem;
		margin-top: 0.5rem;
		flex-wrap: wrap;
	}
	input {
		flex: 1 1 14rem;
		min-height: 44px;
		padding: 0 1rem;
		background: var(--coal-2);
		color: var(--cream);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		font-family: var(--font-mono);
		font-size: 1rem;
	}
	input[aria-invalid='true'] {
		border-color: var(--burgundy-lift);
	}
	.err {
		min-height: 1.5rem;
		margin: 0.5rem 0 0;
		color: var(--cream-dim);
		font-size: 0.9rem;
	}
	.side {
		border-left: 1px solid var(--line);
		padding-left: 1.5rem;
	}
	.side ul {
		list-style: none;
		margin: 1rem 0 0;
		padding: 0;
		display: grid;
		gap: 1.25rem;
		color: var(--cream-dim);
	}
	.n {
		color: var(--cream);
		background: var(--burgundy);
		padding: 0.1rem 0.4rem;
		margin-right: 0.5rem;
		font-size: 0.8rem;
	}

	.block {
		padding: clamp(3rem, 8vw, 6rem) var(--gutter) 0;
	}
	h2 {
		font-size: clamp(1.75rem, 4.5vw, 3.25rem);
		letter-spacing: -0.02em;
		line-height: 1.05;
		margin: 0.5rem 0 2rem;
		max-width: 20ch;
	}
	h3 {
		margin: 0 0 0.25rem;
		font-size: 1.1rem;
	}
	p {
		margin: 0;
	}
	.steps {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--line);
	}
	.steps li {
		display: grid;
		grid-template-columns: 5rem minmax(0, 1fr);
		gap: 1rem;
		padding: 1.25rem 0;
		border-bottom: 1px solid var(--line);
	}
	.steps p {
		color: var(--cream-dim);
		max-width: 60ch;
	}
	.tpls {
		list-style: none;
		margin: 0 0 1.5rem;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
		gap: 0;
		border-top: 1px solid var(--line);
		border-left: 1px solid var(--line);
	}
	.tpls li {
		padding: 1.25rem;
		border-right: 1px solid var(--line);
		border-bottom: 1px solid var(--line);
		display: grid;
		gap: 0.4rem;
		align-content: start;
	}
	.tpls p:last-child {
		color: var(--cream-dim);
		font-size: 0.95rem;
	}
	.faq {
		border-top: 1px solid var(--line);
		max-width: 52rem;
	}
	details {
		border-bottom: 1px solid var(--line);
	}
	summary {
		min-height: 44px;
		display: flex;
		align-items: center;
		cursor: pointer;
		font-weight: 600;
	}
	details p {
		color: var(--cream-dim);
		padding-bottom: 1rem;
	}
	.close {
		background: var(--burgundy-deep);
		margin-top: clamp(3rem, 8vw, 6rem);
		padding-bottom: clamp(3rem, 8vw, 6rem);
	}
	.close .err {
		color: var(--cream);
	}
	@media (max-width: 800px) {
		.hero {
			grid-template-columns: 1fr;
		}
		.side {
			border-left: 0;
			border-top: 1px solid var(--line);
			padding: 1.5rem 0 0;
		}
		.steps li {
			grid-template-columns: 1fr;
			gap: 0.25rem;
		}
	}
</style>
