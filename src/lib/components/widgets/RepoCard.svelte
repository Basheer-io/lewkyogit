<script lang="ts">
	import type { Repo } from '$lib/types';
	let { repo }: { repo: Repo } = $props();
</script>

<div class="card">
	<a href={repo.url} rel="noopener noreferrer">{repo.name}</a>
	{#if repo.description}<p>{repo.description}</p>{/if}
	<p class="meta">
		{repo.language ?? 'No language'} · ★ {repo.stars} · forks {repo.forks}
	</p>
</div>

<style>
	.card {
		display: grid;
		gap: 0.25rem;
	}
	a {
		font-weight: 700;
		color: inherit;
		text-underline-offset: 3px;
	}
	p {
		margin: 0;
	}
	.meta {
		font-size: 0.8rem;
		opacity: 0.7;
	}
</style>
