<script lang="ts">
	import type { Resolved } from '$lib/portfolio';
	import Stats from '../widgets/Stats.svelte';
	import Languages from '../widgets/Languages.svelte';
	import Badges from '../widgets/Badges.svelte';
	import RepoCard from '../widgets/RepoCard.svelte';
	import Socials from '../widgets/Socials.svelte';
	let { r }: { r: Resolved } = $props();
</script>

<article>
	<header>
		{#if r.avatar}<img src={r.avatar} alt="" width="72" height="72" />{/if}
		<div>
			<h1>{r.name}</h1>
			<p class="sub">@{r.login}{#if r.location} · {r.location}{/if}</p>
		</div>
	</header>
	{#if r.show('about') && r.bio}<section><h2>About</h2><p>{r.bio}</p></section>{/if}
	{#if r.show('stats')}<section><h2>Numbers</h2><Stats {r} /></section>{/if}
	{#if r.show('languages')}<section><h2>Languages</h2><Languages {r} /><div class="gap"><Badges {r} /></div></section>{/if}
	{#if r.show('projects')}
		<section>
			<h2>Projects</h2>
			<ul>{#each r.projects as p}<li><RepoCard repo={p} /></li>{/each}</ul>
		</section>
	{/if}
	{#if r.show('links')}<section><h2>Elsewhere</h2><Socials {r} /></section>{/if}
</article>

<style>
	article {
		max-width: 40rem;
		margin: 0 auto;
		padding: 3rem 1.5rem;
		display: grid;
		gap: 2rem;
	}
	header {
		display: flex;
		gap: 1rem;
		align-items: center;
	}
	img {
		border-radius: 50%;
	}
	h1 {
		margin: 0;
		font-size: 2rem;
	}
	h2 {
		margin: 0 0 0.75rem;
		font-size: 0.8rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--pac);
	}
	.sub {
		margin: 0;
		opacity: 0.7;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 1rem;
	}
	.gap {
		margin-top: 1rem;
	}
</style>
