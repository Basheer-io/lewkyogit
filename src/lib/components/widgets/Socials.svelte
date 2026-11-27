<script lang="ts">
	import type { Resolved } from '$lib/portfolio';
	let { r }: { r: Resolved } = $props();
</script>

<ul class="socials">
	{#each r.links as l}
		<li><a href={l.href} rel="noopener noreferrer">{l.label}</a></li>
	{/each}
</ul>

<style>
	.socials {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
	}
	a {
		color: inherit;
		text-underline-offset: 3px;
		display: inline-flex;
		min-height: 44px;
		align-items: center;
	}
</style>
