<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav>
	<div class="nav-inner">
		<a href="/" class="brand">Tord's Kurs</a>
		<div class="links">
			<a href="/">Hjem</a>
			<a href="/oppgaver">Oppgaver</a>
			<a href="/eksterne">Eksterne</a>
		</div>
	</div>
</nav>

{@render children()}

<style>
	nav {
		position: sticky;
		top: 0;
		z-index: 100;
		background: rgba(12, 12, 12, 0.8);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border-bottom: 1px solid #1c1c1c;
	}

	.nav-inner {
		max-width: 820px;
		margin: 0 auto;
		padding: 0 1.5rem;
		height: 54px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.brand {
		font-size: 0.9rem;
		font-weight: 600;
		color: #fff;
		text-decoration: none;
		letter-spacing: -0.01em;
		transition: opacity 150ms ease-out;
	}

	.brand:hover { opacity: 0.7; text-decoration: none; }

	.links {
		display: flex;
		gap: 0.125rem;
	}

	.links a {
		color: var(--text-secondary-muted);
		text-decoration: none;
		font-size: 0.875rem;
		font-weight: 500;
		padding: 0.375rem 0.75rem;
		border-radius: 6px;
		transition: color 150ms ease-out, background-color 150ms ease-out;
	}

	@media (hover: hover) and (pointer: fine) {
		.links a:hover {
			color: var(--text-primary);
			background-color: var(--border);
			text-decoration: none;
		}
	}
</style>
