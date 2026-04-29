<script>
	let { data } = $props();
</script>

<main>
	<a href="/eksterne" class="back">← Tilbake til eksterne</a>

	<header>
		<span class="badge hard">Avansert</span>
		<h1>Oppgave 3 — Hent dagens vær fra Yr</h1>
		<p class="subtitle">Bruk SvelteKit sin <code>+page.server.js</code> til å hente live-data fra <a href="https://developer.yr.no/doc/GettingStarted/" target="_blank" rel="noopener">Meteorologisk institutts API</a> — trygt, serversiderendert, uten CORS-problemer.</p>
	</header>

	<section>
		<h2>Bakgrunn</h2>
		<p>Noen API-er krever spesielle headers (som <code>User-Agent</code>) eller tillater ikke direkte nettleser-kall på grunn av CORS. I slike tilfeller bruker vi SvelteKit sin <strong>server-side load-funksjon</strong>.</p>
		<p>Filen <code>+page.server.js</code> kjøres kun på serveren — aldri i nettleseren. Den eksporterer en <code>load</code>-funksjon som henter data og sender dem til siden som <code>data</code>-prop.</p>

		<div class="flow">
			<div class="flow-step">
				<p class="flow-label">Nettleser</p>
				<p class="flow-desc">Ber om siden</p>
			</div>
			<span class="flow-arrow">→</span>
			<div class="flow-step">
				<p class="flow-label">+page.server.js</p>
				<p class="flow-desc">Henter data fra Yr</p>
			</div>
			<span class="flow-arrow">→</span>
			<div class="flow-step">
				<p class="flow-label">+page.svelte</p>
				<p class="flow-desc">Viser data til bruker</p>
			</div>
		</div>
	</section>

	<section>
		<h2>Slik gjør du det</h2>
		<p>Opprett <code>src/routes/vaer/+page.server.js</code> (API-dokumentasjon: <a href="https://developer.yr.no/doc/GettingStarted/" target="_blank" rel="noopener">developer.yr.no</a>):</p>
		<pre><code>// Dok: https://developer.yr.no/doc/GettingStarted/
export async function load(&#123; fetch &#125;) &#123;
  const url = 'https://api.met.no/weatherapi/locationforecast/2.0/compact'
    + '?lat=59.9139&lon=10.7522';

  const res = await fetch(url, &#123;
    headers: &#123; 'User-Agent': 'MittProsjekt/1.0 din@epost.no' &#125;
  &#125;);

  const json = await res.json();
  const nu = json.properties.timeseries[0];
  const detaljer = nu.data.instant.details;

  return &#123;
    temperatur: detaljer.air_temperature,
    vind: detaljer.wind_speed,
    symbol: nu.data.next_1_hours?.summary?.symbol_code
  &#125;;
&#125;</code></pre>

		<p>Opprett så <code>src/routes/vaer/+page.svelte</code>:</p>
		<pre><code>&lt;script&gt;
  let &#123; data &#125; = $props();
&lt;/script&gt;

&lt;h1&gt;Vær i Oslo&lt;/h1&gt;
&lt;p&gt;Temperatur: &#123;data.temperatur&#125; °C&lt;/p&gt;
&lt;p&gt;Vind: &#123;data.vind&#125; m/s&lt;/p&gt;</code></pre>
	</section>

	<section>
		<h2>Live eksempel — Oslo akkurat nå</h2>

		{#if data.feil}
			<p class="feil">Klarte ikke hente værdata: {data.feil}</p>
		{:else}
			<div class="vær-kort">
				<div class="vær-symbol">{data.symbol.emoji}</div>
				<div class="vær-info">
					<p class="vær-tilstand">{data.symbol.tekst}</p>
					<div class="vær-tall">
						<span class="vær-verdi">
							<span class="tall">{data.temperatur}</span>
							<span class="enhet">°C</span>
						</span>
						<span class="sep">·</span>
						<span class="vær-verdi">
							<span class="tall">{data.vind}</span>
							<span class="enhet">m/s</span>
						</span>
						<span class="sep">·</span>
						<span class="vær-verdi">
							<span class="tall">{data.fuktighet}</span>
							<span class="enhet">% fukt.</span>
						</span>
					</div>
					<p class="vær-tid">Oppdatert: {new Date(data.tid).toLocaleTimeString('no-NO', { hour: '2-digit', minute: '2-digit' })}</p>
				</div>
			</div>
		{/if}
	</section>

	<section>
		<h2>Oppgaven</h2>
		<ol>
			<li>Opprett <code>src/routes/vaer/+page.server.js</code> som henter fra Yr-API-et.</li>
			<li>Opprett <code>src/routes/vaer/+page.svelte</code> som viser temperaturen og vindstyrken.</li>
			<li>Bytt ut Oslo-koordinatene med din egen by — finn koordinater på <a href="https://www.latlong.net" target="_blank">latlong.net</a>.</li>
			<li><strong>Bonus:</strong> Vis vær for de neste 6 timene ved å loope gjennom <code>timeseries</code>-arrayen med <code>{'{#each}'}</code>.</li>
		</ol>
	</section>

	<section>
		<h2>Om Yr-API-et</h2>
		<ul>
			<li>Gratis API fra Meteorologisk institutt — ingen API-nøkkel trengs.</li>
			<li><code>User-Agent</code>-headeren er påkrevd og skal identifisere appen og kontaktinfo.</li>
			<li>Full dokumentasjon: <a href="https://developer.yr.no/doc/GettingStarted/" target="_blank">developer.yr.no</a></li>
		</ul>
	</section>
</main>

<style>
	header { margin-bottom: 2.5rem; }

	h1 {
		font-size: 1.6rem;
		font-weight: 700;
		color: #fff;
		letter-spacing: -0.02em;
		margin: 0.5rem 0;
	}

	.flow {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: var(--bg-code);
		border: 1px solid var(--border);
		border-radius: 8px;
		padding: 1rem 1.25rem;
		margin: 1rem 0;
		flex-wrap: wrap;
	}

	.flow-step { flex: 1; min-width: 100px; }

	.flow-label {
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--code);
		font-family: 'Fira Code', ui-monospace, monospace;
		margin: 0 0 0.25rem;
	}

	.flow-desc { font-size: 0.85rem; color: var(--text-tertiary); margin: 0; }
	.flow-arrow { color: var(--border-strong); font-size: 1.1rem; flex-shrink: 0; }

	.feil { color: #e04545; font-style: italic; }

	.vær-kort {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		background: var(--bg-elevated);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 1.5rem;
	}

	.vær-symbol { font-size: 3rem; line-height: 1; flex-shrink: 0; }

	.vær-tilstand {
		font-size: 1.05rem;
		font-weight: 500;
		color: var(--text-secondary);
		margin: 0 0 0.5rem;
	}

	.vær-tall {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
		margin-bottom: 0.5rem;
	}

	.vær-verdi { display: flex; align-items: baseline; gap: 0.2rem; }

	.tall {
		font-size: 1.3rem;
		font-weight: 700;
		color: var(--text-primary);
		font-variant-numeric: tabular-nums;
	}

	.enhet { font-size: 0.825rem; color: var(--text-tertiary); }
	.sep { color: var(--border-strong); }

	.vær-tid { font-size: 0.8rem; color: var(--text-quaternary); margin: 0; }
</style>
