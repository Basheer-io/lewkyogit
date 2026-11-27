<script lang="ts">
	import type { Resolved } from '$lib/portfolio';
	let { r, max = 6 }: { r: Resolved; max?: number } = $props();
	const top = $derived(r.languages.slice(0, max));
	const total = $derived(r.languages.reduce((s, l) => s + l.count, 0));
</script>

{#if top.length}
	<ul class="langs" aria-label="Repositories by primary language">
		{#each top as l}
			<li>
				<span>{l.name}</span>
				<span class="bar" aria-hidden="true"><i style="width:{(l.count / total) * 100}%"></i></span>
				<span>{l.count}</span>
			</li>
		{/each}
	</ul>
{:else}
	<p>No language data.</p>
{/if}

<style>
	.langs {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.4rem;
	}
	li {
		display: grid;
		grid-template-columns: 8rem 1fr 2rem;
		gap: 0.75rem;
		align-items: center;
		font-size: 0.9rem;
	}
	.bar {
		height: 8px;
		background: color-mix(in srgb, currentColor 18%, transparent);
	}
	i {
		display: block;
		height: 100%;
		background: var(--pac);
	}
</style>
