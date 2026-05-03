<script>
	let { data } = $props();
</script>

<main>
	<a href="/oppgaver" class="back">← Tilbake til oppgaver</a>

	<header>
		<span class="badge hard">Avansert</span>
		<h1>Oppgave 4 — Hent dagens vær fra Yr</h1>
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
		<h2>Server-filen</h2>
		<p>Opprett <code>src/routes/vaer/+page.server.js</code> (API-dokumentasjon: <a href="https://developer.yr.no/doc/GettingStarted/" target="_blank" rel="noopener">developer.yr.no</a>):</p>
		<pre><code>// Yr / Meteorologisk institutt
// Dok: https://developer.yr.no/doc/GettingStarted/
const SYMBOL_MAP = &#123;
  clearsky_day: &#123; tekst: 'Klarvær', emoji: '☀️' &#125;,
  fair_day: &#123; tekst: 'Lettskyet', emoji: '🌤️' &#125;,
  partlycloudy_day: &#123; tekst: 'Delvis skyet', emoji: '⛅' &#125;,
  cloudy: &#123; tekst: 'Overskyet', emoji: '☁️' &#125;,
  fog: &#123; tekst: 'Tåke', emoji: '🌫️' &#125;,
  lightrain: &#123; tekst: 'Lett regn', emoji: '🌦️' &#125;,
  rain: &#123; tekst: 'Regn', emoji: '🌧️' &#125;,
  heavyrain: &#123; tekst: 'Kraftig regn', emoji: '⛈️' &#125;,
  // ...legg til flere koder ved behov, se Yr-dokumentasjonen
&#125;;

export async function load(&#123; fetch &#125;) &#123;
  // Oslo: lat=59.9139, lon=10.7522
  const url =
    'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=59.9139&lon=10.7522';

  const res = await fetch(url, &#123;
    headers: &#123; 'User-Agent': 'MittProsjekt/1.0 din@epost.no' &#125;
  &#125;);

  if (!res.ok) &#123;
    return &#123; feil: `Yr svarte med $&#123;res.status&#125;` &#125;;
  &#125;

  const json = await res.json();
  const nu = json.properties.timeseries[0];
  const detaljer = nu.data.instant.details;
  const symbolKode = nu.data.next_1_hours?.summary?.symbol_code ?? 'ukjent';
  const symbol = SYMBOL_MAP[symbolKode] ?? &#123; tekst: symbolKode, emoji: '🌡️' &#125;;

  return &#123;
    temperatur: detaljer.air_temperature,
    vind: detaljer.wind_speed,
    fuktighet: detaljer.relative_humidity,
    symbol
  &#125;;
&#125;</code></pre>
	</section>

	<section>
		<h2>Side-filen</h2>
		<p>Opprett <code>src/routes/vaer/+page.svelte</code>:</p>
		<pre><code>&lt;script&gt;
  let &#123; data &#125; = $props();
&lt;/script&gt;

&lt;h1&gt;Vær i Oslo&lt;/h1&gt;

&#123;#if data.feil&#125;
  &lt;p class="feil"&gt;Klarte ikke hente værdata: &#123;data.feil&#125;&lt;/p&gt;
&#123;:else&#125;
  &lt;div class="vær-kort"&gt;
    &lt;div class="vær-symbol"&gt;&#123;data.symbol.emoji&#125;&lt;/div&gt;
    &lt;div&gt;
      &lt;p class="vær-tilstand"&gt;&#123;data.symbol.tekst&#125;&lt;/p&gt;
      &lt;p&gt;&#123;data.temperatur&#125; °C · &#123;data.vind&#125; m/s · &#123;data.fuktighet&#125;% fukt.&lt;/p&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&#123;/if&#125;

&lt;style&gt;
  .feil &#123; color: #dc2626; font-style: italic; &#125;

  .vær-kort &#123;
    display: flex;
    align-items: center;
    gap: 1.5rem;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 1.5rem;
  &#125;

  .vær-symbol &#123; font-size: 3rem; line-height: 1; &#125;

  .vær-tilstand &#123;
    font-size: 1.05rem;
    font-weight: 500;
    color: #111827;
    margin: 0 0 0.5rem;
  &#125;

  .vær-kort p &#123; color: #374151; margin: 0; &#125;
&lt;/style&gt;</code></pre>
	</section>

	<section>
		<h2>Live eksempel — Oslo akkurat nå</h2>
		<p>Koden ovenfor produserer dette:</p>

		{#if data.feil}
			<p class="feil">Klarte ikke hente værdata: {data.feil}</p>
		{:else}
			<div class="vær-kort">
				<div class="vær-symbol">{data.symbol.emoji}</div>
				<div>
					<p class="vær-tilstand">{data.symbol.tekst}</p>
					<p class="vær-tall">{data.temperatur} °C · {data.vind} m/s · {data.fuktighet}% fukt.</p>
				</div>
			</div>
		{/if}
	</section>

	<section>
		<h2>Oppgaven</h2>
		<ol>
			<li>Opprett <code>src/routes/vaer/+page.server.js</code> som vist over.</li>
			<li>Opprett <code>src/routes/vaer/+page.svelte</code> som viser dataen.</li>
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
		background: #0d0d0d;
		border: 1px solid #1c1c1c;
		border-radius: 8px;
		padding: 1rem 1.25rem;
		margin: 1rem 0;
		flex-wrap: wrap;
	}

	.flow-step { flex: 1; min-width: 100px; }

	.flow-label {
		font-size: 0.78rem;
		font-weight: 600;
		color: #7ec8a4;
		font-family: 'Fira Code', ui-monospace, monospace;
		margin: 0 0 0.25rem;
	}

	.flow-desc { font-size: 0.85rem; color: #999; margin: 0; }
	.flow-arrow { color: #2a2a2a; font-size: 1.1rem; flex-shrink: 0; }

	.feil { color: #e04545; font-style: italic; }

	.vær-kort {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		background: #111;
		border: 1px solid #1c1c1c;
		border-radius: 12px;
		padding: 1.5rem;
	}

	.vær-symbol { font-size: 3rem; line-height: 1; flex-shrink: 0; }

	.vær-tilstand {
		font-size: 1.05rem;
		font-weight: 500;
		color: #e0e0e0;
		margin: 0 0 0.5rem;
	}

	.vær-tall {
		color: #f5f5f5;
		font-size: 1rem;
		margin: 0;
	}
</style>
