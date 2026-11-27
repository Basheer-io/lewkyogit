<script lang="ts">
	import type { Resolved } from '$lib/portfolio';
	let { r }: { r: Resolved } = $props();
	const items = $derived([
		['Repositories', String(r.repos)],
		['Followers', String(r.followers)],
		['Following', String(r.following)],
		['Stars (loaded repos)', String(r.stars)],
		['Contributions, 12 mo', r.contributions === null ? 'Not available' : String(r.contributions)]
	]);
</script>

<dl class="stats">
	{#each items as [k, v]}
		<div><dt>{k}</dt><dd>{v}</dd></div>
	{/each}
</dl>

<style>
	.stats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
		gap: 0.75rem;
		margin: 0;
	}
	div {
		border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
		padding: 0.6rem 0.75rem;
	}
	dt {
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		opacity: 0.7;
	}
	dd {
		margin: 0.15rem 0 0;
		font-size: 1.25rem;
		font-weight: 700;
	}
</style>
