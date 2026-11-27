<script lang="ts">
	import '../app.css';
	import { SITE_NAME } from '$lib/config';

	let { children } = $props();
</script>

<a class="skip" href="#main">Skip to content</a>

<header class="bar">
	<a class="brand" href="/">{SITE_NAME}</a>
	<nav aria-label="Main"><a class="navlink" href="/templates">Templates</a></nav>
</header>

<main id="main">
	{@render children()}
</main>

<footer class="foot">
	<span class="label">{SITE_NAME} — open source, MIT</span>
	<span class="label">Not affiliated with GitHub</span>
</footer>

<style>
	.skip {
		position: absolute;
		left: -999px;
		top: 0;
		background: var(--cream);
		color: var(--coal);
		padding: 0.75rem 1rem;
		z-index: 10;
	}
	.skip:focus {
		left: 0;
	}
	.bar,
	.foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		flex-wrap: wrap;
		padding: 0 var(--gutter);
		min-height: 64px;
	}
	.bar {
		border-bottom: 1px solid var(--line);
	}
	.foot {
		border-top: 1px solid var(--line);
		margin-top: 4rem;
		padding-block: 1rem;
	}
	.navlink {
		font-family: var(--font-mono);
		font-size: 0.85rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		text-decoration: none;
		min-height: 44px;
		display: inline-flex;
		align-items: center;
	}
	.brand {
		font-family: var(--font-mono);
		text-transform: uppercase;
		letter-spacing: 0.28em;
		font-weight: 700;
		text-decoration: none;
		min-height: 44px;
		display: inline-flex;
		align-items: center;
	}
</style>
