<script lang="ts">
	import type { Resolved } from '$lib/portfolio';
	let { r }: { r: Resolved } = $props();
</script>

{#if r.languages.length}
	<ul class="badges" aria-label="Technologies">
		{#each r.languages.slice(0, 8) as l}<li>{l.name}</li>{/each}
	</ul>
{/if}

<style>
	.badges {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	li {
		padding: 0.2rem 0.6rem;
		background: var(--pac);
		color: var(--pon);
		font-size: 0.8rem;
		border-radius: 2px;
	}
</style>
