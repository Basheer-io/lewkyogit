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
	<header class="box">
		{#if r.avatar}<img src={r.avatar} alt="" width="96" height="96" />{/if}
		<div>
			<p class="tag">PLAYER 1</p>
			<h1>{r.name}</h1>
			<p>@{r.login}{#if r.location} / {r.location}{/if}</p>
		</div>
	</header>
	{#if r.show('about') && r.bio}<section class="box"><h2>QUEST LOG</h2><p>{r.bio}</p></section>{/if}
	{#if r.show('stats')}<section class="box"><h2>STATS</h2><Stats {r} /></section>{/if}
	{#if r.show('languages')}
		<section class="box"><h2>SKILLS</h2><Languages {r} /><div class="gap"><Badges {r} /></div></section>
	{/if}
	{#if r.show('projects')}
		<section>
			<h2 class="plain">LEVELS</h2>
			<ul class="grid">{#each r.projects as p}<li class="box"><RepoCard repo={p} /></li>{/each}</ul>
		</section>
	{/if}
	{#if r.show('links')}<section class="box"><h2>CONTACT</h2><Socials {r} /></section>{/if}
</div>

<style>
	.wrap {
		max-width: 56rem;
		margin: 0 auto;
		padding: 2rem 1.25rem 3rem;
		display: grid;
		gap: 1.5rem;
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}
	.box {
		border: 4px solid currentColor;
		box-shadow: 6px 6px 0 var(--pac);
		padding: 1rem;
	}
	header {
		display: flex;
		gap: 1.25rem;
		align-items: center;
		flex-wrap: wrap;
	}
	img {
		image-rendering: pixelated;
		border: 4px solid currentColor;
	}
	h1 {
		margin: 0.25rem 0;
		font-size: clamp(1.5rem, 5vw, 2.5rem);
	}
	h2 {
		margin: 0 0 0.75rem;
		font-size: 0.9rem;
		color: var(--pac);
		background: var(--pfg);
		display: inline-block;
		padding: 0.1rem 0.5rem;
	}
	h2.plain {
		margin-bottom: 1rem;
	}
	p {
		margin: 0;
	}
	.tag {
		font-size: 0.75rem;
		background: var(--pac);
		color: var(--pon);
		display: inline-block;
		padding: 0.1rem 0.5rem;
	}
	.grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: 1.5rem;
	}
	.gap {
		margin-top: 1rem;
	}
</style>
