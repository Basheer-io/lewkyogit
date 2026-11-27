<script lang="ts">
	import type { Resolved } from '$lib/portfolio';
	import Stats from '../widgets/Stats.svelte';
	import Languages from '../widgets/Languages.svelte';
	import RepoCard from '../widgets/RepoCard.svelte';
	import Socials from '../widgets/Socials.svelte';
	let { r }: { r: Resolved } = $props();
</script>

<div class="term">
	<div class="bar" aria-hidden="true"><span></span><span></span><span></span><b>{r.login}@github: ~</b></div>
	<div class="body">
		<p class="cmd"><span>$</span> whoami</p>
		<p>{r.name}{#if r.location} — {r.location}{/if}</p>
		{#if r.show('about') && r.bio}
			<p class="cmd"><span>$</span> cat about.txt</p>
			<p>{r.bio}</p>
		{/if}
		{#if r.show('stats')}
			<p class="cmd"><span>$</span> github --stats</p>
			<Stats {r} />
		{/if}
		{#if r.show('languages')}
			<p class="cmd"><span>$</span> github --languages</p>
			<Languages {r} />
		{/if}
		{#if r.show('projects')}
			<p class="cmd"><span>$</span> ls projects/ <em>({r.featuredSource})</em></p>
			<ul>{#each r.projects as p}<li><RepoCard repo={p} /></li>{/each}</ul>
		{/if}
		{#if r.show('links')}
			<p class="cmd"><span>$</span> cat links</p>
			<Socials {r} />
		{/if}
		<p class="cmd"><span>$</span> <i class="cursor"></i></p>
	</div>
</div>

<style>
	.term {
		max-width: 52rem;
		margin: 2rem auto;
		border: 1px solid color-mix(in srgb, currentColor 35%, transparent);
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.5rem 0.75rem;
		border-bottom: 1px solid color-mix(in srgb, currentColor 35%, transparent);
		font-size: 0.8rem;
	}
	.bar span {
		width: 10px;
		height: 10px;
		border: 1px solid currentColor;
		border-radius: 50%;
	}
	.bar b {
		margin-left: 0.75rem;
		font-weight: 400;
		opacity: 0.7;
	}
	.body {
		padding: 1rem 1.25rem 1.5rem;
		display: grid;
		gap: 0.75rem;
	}
	p {
		margin: 0;
	}
	.cmd span {
		color: var(--pac);
		font-weight: 700;
	}
	em {
		opacity: 0.6;
		font-style: normal;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0 0 0 1rem;
		border-left: 2px solid var(--pac);
		display: grid;
		gap: 0.75rem;
	}
	.cursor {
		display: inline-block;
		width: 0.6em;
		height: 1em;
		background: currentColor;
		vertical-align: text-bottom;
	}
</style>
