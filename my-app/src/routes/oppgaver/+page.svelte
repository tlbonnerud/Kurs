<main>
	<header>
		<p class="eyebrow" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 50ms both">Selvstendig arbeid</p>
		<h1 style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 100ms both">Oppgaver</h1>
		<p class="subtitle" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 150ms both">Disse oppgavene gjøres i ditt eget, tomme SvelteKit-prosjekt — ikke i kursprosjektet.</p>
	</header>

	<div class="notice" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 175ms both">
		<span class="notice-icon">→</span>
		<p>Har du ikke satt opp prosjektet ennå? Gå til <a href="/">hjemside</a> for installasjonsveiledning.</p>
	</div>

	<div class="cards">
		<a href="/oppgaver/oppgave1" class="card" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 200ms both">
			<div class="card-meta">
				<span class="card-label">Oppgave 1</span>
				<span class="badge easy">Enkel</span>
			</div>
			<h2>Routes, Layout og Lenker</h2>
			<p>Bygg din første mappestruktur og del felles elementer med <code>+layout.svelte</code> på tvers av sider.</p>
			<span class="arrow">→</span>
		</a>

		<a href="/oppgaver/oppgave2" class="card" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 270ms both">
			<div class="card-meta">
				<span class="card-label">Oppgave 2</span>
				<span class="badge medium">Middels</span>
			</div>
			<h2>Vise lister med <code>{'{#each}'}</code></h2>
			<p>Definer en liste i <code>&lt;script&gt;</code> og render hvert element dynamisk med Svelte sin <code>{'{#each}'}</code>-syntaks.</p>
			<span class="arrow">→</span>
		</a>

		<a href="/oppgaver/oppgave3" class="card" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 340ms both">
			<div class="card-meta">
				<span class="card-label">Oppgave 3</span>
				<span class="badge medium">Middels</span>
			</div>
			<h2>Lage og bruke komponenter</h2>
			<p>Pakk gjenbrukbar UI inn i en egen <code>.svelte</code>-fil under <code>$lib</code> og bruk den med ulike props.</p>
			<span class="arrow">→</span>
		</a>

		<a href="/oppgaver/oppgave4" class="card" style="animation: fadeUp 400ms cubic-bezier(0.23,1,0.32,1) 410ms both">
			<div class="card-meta">
				<span class="card-label">Oppgave 4</span>
				<span class="badge hard">Avansert</span>
			</div>
			<h2>Hent dagens vær fra Yr</h2>
			<p>Bruk SvelteKit sin <code>+page.server.js</code> til å hente live-værdata fra Meteorologisk institutts API og vis det på siden.</p>
			<span class="arrow">→</span>
		</a>
	</div>
</main>

<style>
	main { padding-top: 4rem; }

	header { margin-bottom: 2rem; }

	h1 {
		font-size: 2rem;
		font-weight: 700;
		color: #fff;
		letter-spacing: -0.025em;
		margin-bottom: 0.5rem;
	}

	.notice {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: #111;
		border: 1px solid #1c1c1c;
		border-radius: 8px;
		padding: 0.875rem 1.1rem;
		margin-bottom: 2rem;
	}

	.notice-icon { color: var(--accent); font-size: 0.9rem; flex-shrink: 0; }
	.notice p { color: var(--text-secondary-muted); font-size: 0.9rem; margin: 0; }
</style>
