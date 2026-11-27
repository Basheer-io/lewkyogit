<script lang="ts">
	import type { Resolved } from '$lib/portfolio';
	import Stats from '../widgets/Stats.svelte';
	import Languages from '../widgets/Languages.svelte';
	import RepoCard from '../widgets/RepoCard.svelte';
	import Socials from '../widgets/Socials.svelte';
	let { r }: { r: Resolved } = $props();
</script>

<article>
	<header>
		<p class="kicker">Portfolio / @{r.login}{#if r.location} / {r.location}{/if}</p>
		<h1>{r.name}</h1>
	</header>
	<div class="cols">
		<div class="main">
			{#if r.show('about') && r.bio}<p class="lede">{r.bio}</p>{/if}
			{#if r.show('projects')}
				<h2>Selected work</h2>
				<ol>
					{#each r.projects as p, i}
						<li><span class="n">{String(i + 1).padStart(2, '0')}</span><RepoCard repo={p} /></li>
					{/each}
				</ol>
			{/if}
		</div>
		<aside>
			{#if r.show('stats')}<h2>Facts</h2><Stats {r} />{/if}
			{#if r.show('languages')}<h2>Languages</h2><Languages {r} />{/if}
			{#if r.show('links')}<h2>Find me</h2><Socials {r} />{/if}
		</aside>
	</div>
</article>

<style>
	article {
		max-width: 64rem;
		margin: 0 auto;
		padding: 3rem 1.5rem;
	}
	.kicker {
		font-family: system-ui, sans-serif;
		font-size: 0.75rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		margin: 0;
	}
	h1 {
		font-size: clamp(3rem, 11vw, 8rem);
		line-height: 0.92;
		letter-spacing: -0.03em;
		margin: 0.5rem 0 2rem;
		border-bottom: 3px solid currentColor;
		padding-bottom: 1.5rem;
	}
	.cols {
		display: grid;
		grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
		gap: 3rem;
	}
	.lede {
		font-size: 1.4rem;
		line-height: 1.4;
		margin: 0 0 2rem;
	}
	h2 {
		font-family: system-ui, sans-serif;
		font-size: 0.75rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--pac);
		margin: 1.5rem 0 0.75rem;
	}
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		display: grid;
		grid-template-columns: 3rem 1fr;
		padding: 1rem 0;
		border-top: 1px solid color-mix(in srgb, currentColor 35%, transparent);
	}
	.n {
		font-family: system-ui, sans-serif;
		color: var(--pac);
		font-weight: 700;
	}
	@media (max-width: 760px) {
		.cols {
			grid-template-columns: 1fr;
		}
	}
</style>
