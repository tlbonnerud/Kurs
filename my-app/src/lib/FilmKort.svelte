<script>
	let { film } = $props();
</script>

<article class="filmkort">
	<h3>{film.tittel}</h3>
	<p class="meta">{film.regissør} • {film.år}</p>
</article>

<style>
	.filmkort {
		background: #1a1a1a;
		border: 1px solid #2a2a2a;
		border-radius: 8px;
		padding: 0.875rem 1rem;
	}

	h3 {
		color: #e0e0e0;
		font-size: 0.95rem;
		font-weight: 600;
		margin: 0 0 0.25rem;
	}

	.meta {
		color: #888;
		font-size: 0.8rem;
		margin: 0;
	}
</style>
