<main>
	<header>
		<p class="eyebrow" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 50ms both">Øvelser</p>
		<h1 style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 100ms both">Oppgaver</h1>
		<p class="subtitle" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 150ms both">Tre praktiske øvelser for å lære SvelteKit.</p>
	</header>

	<div class="cards">
		<a href="/oppgaver/oppgave1" class="card" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 200ms both">
			<div class="card-meta">
				<span class="card-label">Oppgave 1</span>
				<span class="badge easy">Enkel</span>
			</div>
			<h2>Routes, Layout og Lenker</h2>
			<p>Lær hvordan SvelteKit organiserer sider gjennom mappestruktur, og bruk <code>+layout.svelte</code> til å dele elementer på tvers av sider.</p>
			<span class="arrow">→</span>
		</a>

		<a href="/oppgaver/oppgave2" class="card" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 270ms both">
			<div class="card-meta">
				<span class="card-label">Oppgave 2</span>
				<span class="badge medium">Middels</span>
			</div>
			<h2>Vise lister med <code>{'{#each}'}</code></h2>
			<p>Bruk Svelte sin innebygde <code>{'{#each}'}</code>-syntaks til å rendre mange elementer fra en liste enkelt og effektivt.</p>
			<span class="arrow">→</span>
		</a>

		<a href="/oppgaver/oppgave3" class="card" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 340ms both">
			<div class="card-meta">
				<span class="card-label">Oppgave 3</span>
				<span class="badge hard">Avansert</span>
			</div>
			<h2>API-kall via <code>$lib</code></h2>
			<p>Hent data fra et eksternt API ved hjelp av en hjelpefunksjon i <code>src/lib</code>-mappen og vis resultatet på siden.</p>
			<span class="arrow">→</span>
		</a>
	</div>
</main>

<style>
	main { padding-top: 4rem; }

	header { margin-bottom: 3rem; }

	h1 {
		font-size: 2rem;
		font-weight: 700;
		color: #fff;
		letter-spacing: -0.025em;
		margin-bottom: 0.5rem;
	}
</style>
