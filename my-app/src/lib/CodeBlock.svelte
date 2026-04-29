<script>
	let { code } = $props();

	let copied = $state(false);
	let timer;

	async function kopier() {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 1800);
		} catch (e) {
			console.error('Kopiering mislyktes:', e);
		}
	}
</script>

<div class="block">
	<pre><code>{code}</code></pre>
	<button
		class="copy"
		class:copied
		onclick={kopier}
		aria-label={copied ? 'Kopiert!' : 'Kopier kode'}
		title={copied ? 'Kopiert!' : 'Kopier kode'}
	>
		{#if copied}
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<polyline points="20 6 9 17 4 12" />
			</svg>
		{:else}
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
				<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
			</svg>
		{/if}
	</button>
</div>

<style>
	.block {
		position: relative;
		margin: 0.5rem 0;
	}

	pre {
		background: #0d0d0d;
		border: 1px solid #1c1c1c;
		border-radius: 8px;
		padding: 0.85rem 3rem 0.85rem 1.1rem;
		overflow-x: auto;
		margin: 0;
	}

	code {
		font-family: 'Fira Code', ui-monospace, monospace;
		font-size: 0.825rem;
		color: #7ec8a4;
		white-space: pre;
	}

	.copy {
		position: absolute;
		top: 0.4rem;
		right: 0.4rem;
		width: 28px;
		height: 28px;
		background: #161616;
		border: 1px solid #222;
		border-radius: 6px;
		color: #666;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0;
		transition:
			color 150ms ease-out,
			background-color 150ms ease-out,
			transform 150ms cubic-bezier(0.23, 1, 0.32, 1),
			border-color 150ms ease-out;
	}

	@media (hover: hover) and (pointer: fine) {
		.copy:hover {
			color: #ddd;
			background: #1c1c1c;
			border-color: #2a2a2a;
		}
	}

	.copy:active {
		transform: scale(0.92);
	}

	.copy.copied {
		color: #4caf50;
		border-color: #1b3a1c;
		background: #0f2410;
	}

	.copy svg {
		display: block;
	}
</style>
