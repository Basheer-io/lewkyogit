<script lang="ts">
	import type { Resolved } from '$lib/portfolio';
	import Stats from '../widgets/Stats.svelte';
	import Languages from '../widgets/Languages.svelte';
	import Badges from '../widgets/Badges.svelte';
	import RepoCard from '../widgets/RepoCard.svelte';
	import Socials from '../widgets/Socials.svelte';
	let { r }: { r: Resolved } = $props();
</script>

<div class="wrap">
	<header>
		<span class="side">{r.name}</span>
		<h1 aria-label={r.login}>{r.login}</h1>
		{#if r.show('about') && r.bio}<p class="bio">{r.bio}</p>{/if}
	</header>

	<div class="grid">
		{#if r.show('stats')}<section class="a"><Stats {r} /></section>{/if}
		{#if r.show('languages')}
			<section class="b"><Languages {r} /><div class="gap"><Badges {r} /></div></section>
		{/if}
		{#if r.show('projects')}
			{#each r.projects as p, i}
				<section class="p" class:shift={i % 2 === 1}>
					<span class="idx" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
					<RepoCard repo={p} />
				</section>
			{/each}
		{/if}
		{#if r.show('links')}<section class="c"><Socials {r} /></section>{/if}
	</div>
</div>

<style>
	.wrap {
		padding: 2rem 1.5rem 3rem;
		overflow: hidden;
	}
	header {
		position: relative;
		padding-left: 2.5rem;
		margin-bottom: 2rem;
	}
	.side {
		position: absolute;
		left: 0;
		top: 0.5rem;
		writing-mode: vertical-rl;
		transform: rotate(180deg);
		font-size: 0.75rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
	}
	h1 {
		margin: 0;
		font-size: clamp(3rem, 14vw, 10rem);
		line-height: 0.9;
		color: transparent;
		-webkit-text-stroke: 2px var(--pfg);
		overflow-wrap: anywhere;
	}
	.bio {
		max-width: 36rem;
		margin: 1rem 0 0 4rem;
		font-size: 1.1rem;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(12, minmax(0, 1fr));
		gap: 1.25rem;
	}
	section {
		border: 1px solid color-mix(in srgb, currentColor 35%, transparent);
		padding: 1rem;
		grid-column: span 6;
	}
	.a {
		grid-column: 1 / span 7;
		background: var(--pac);
		color: var(--pon);
	}
	.b {
		grid-column: 8 / span 5;
	}
	.p {
		grid-column: 1 / span 6;
		position: relative;
	}
	.p.shift {
		grid-column: 7 / span 6;
		margin-top: 2.5rem;
	}
	.idx {
		position: absolute;
		top: -0.9rem;
		right: 0.75rem;
		font-size: 1.5rem;
		font-weight: 700;
		background: var(--pbg);
		padding: 0 0.4rem;
		color: var(--pac);
	}
	.c {
		grid-column: 1 / -1;
	}
	.gap {
		margin-top: 1rem;
	}
	@media (max-width: 760px) {
		section,
		.a,
		.b,
		.p,
		.p.shift {
			grid-column: 1 / -1;
			margin-top: 0;
		}
		.bio {
			margin-left: 0;
		}
	}
</style>
