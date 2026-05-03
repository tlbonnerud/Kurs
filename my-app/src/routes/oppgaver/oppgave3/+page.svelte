<script>
	import FilmKort from '$lib/FilmKort.svelte';

	let filmer = [
		{ tittel: 'Interstellar', år: 2014, regissør: 'Christopher Nolan' },
		{ tittel: 'Parasite', år: 2019, regissør: 'Bong Joon-ho' },
		{ tittel: 'Spirited Away', år: 2001, regissør: 'Hayao Miyazaki' },
	];
</script>

<main>
	<a href="/oppgaver" class="back">← Tilbake til oppgaver</a>

	<header>
		<span class="badge medium">Middels</span>
		<h1>Oppgave 3 — Lage og bruke komponenter</h1>
		<p class="subtitle">Pakk gjenbrukbar UI inn i en egen <code>.svelte</code>-fil og bruk den så mange ganger du vil — med ulike data hver gang.</p>
	</header>

	<section>
		<h2>Bakgrunn</h2>
		<p>En <strong>komponent</strong> i Svelte er bare en <code>.svelte</code>-fil med markup, stil og logikk. Du importerer den i andre filer og slipper å gjenta den samme HTML-en.</p>
		<p>Komponenter mottar data via <strong>props</strong> — du eksponerer dem med <code>$props()</code>, og forelderen sender dem inn som attributter.</p>
	</section>

	<section>
		<h2>Lag komponenten</h2>
		<p>Opprett filen <code>src/lib/FilmKort.svelte</code> med dette innholdet:</p>
		<pre><code>&lt;script&gt;
  let &#123; film &#125; = $props();
&lt;/script&gt;

&lt;article class="filmkort"&gt;
  &lt;h3&gt;&#123;film.tittel&#125;&lt;/h3&gt;
  &lt;p class="meta"&gt;&#123;film.regissør&#125; • &#123;film.år&#125;&lt;/p&gt;
&lt;/article&gt;

&lt;style&gt;
  .filmkort &#123;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 0.875rem 1rem;
  &#125;
  h3 &#123;
    color: #111827;
    font-size: 0.95rem;
    font-weight: 600;
    margin: 0 0 0.25rem;
  &#125;
  .meta &#123; color: #6b7280; font-size: 0.8rem; margin: 0; &#125;
&lt;/style&gt;</code></pre>
	</section>

	<section>
		<h2>Ta i bruk</h2>
		<p>I <code>src/routes/+page.svelte</code> (eller en annen rute), importer komponenten og bruk <code>{'{#each}'}</code> fra forrige oppgave til å rendre én <code>FilmKort</code> per film:</p>
		<pre><code>&lt;script&gt;
  import FilmKort from '$lib/FilmKort.svelte';

  let filmer = [
    &#123; tittel: 'Interstellar', år: 2014, regissør: 'Christopher Nolan' &#125;,
    &#123; tittel: 'Parasite', år: 2019, regissør: 'Bong Joon-ho' &#125;,
    &#123; tittel: 'Spirited Away', år: 2001, regissør: 'Hayao Miyazaki' &#125;,
  ];
&lt;/script&gt;

&#123;#each filmer as film&#125;
  &lt;FilmKort &#123;film&#125; /&gt;
&#123;/each&#125;</code></pre>
	</section>

	<section>
		<h2>Live eksempel</h2>
		<p>Koden ovenfor produserer dette:</p>
		<div class="film-list">
			{#each filmer as film}
				<FilmKort {film} />
			{/each}
		</div>
	</section>

	<section>
		<h2>Oppgaven</h2>
		<ol>
			<li>Lag <code>src/lib/FilmKort.svelte</code> som vist over og bruk den i en av sidene dine.</li>
			<li>Lag deretter en til komponent for et annet tema — f.eks. <code>BykKort</code> eller <code>ArtistKort</code> — med dine egne props.</li>
			<li>Bruk den nye komponenten sammen med <code>{'{#each}'}</code> for å rendre flere kort på rad.</li>
			<li><strong>Bonus:</strong> Legg til en <code>farge</code>-prop som bestemmer bakgrunnsfarge på kortet — sett den med <code>style="background: &#123;farge&#125;"</code> inne i komponenten.</li>
		</ol>
	</section>

	<section>
		<h2>Tips</h2>
		<ul>
			<li><code>$lib</code> er et alias for <code>src/lib/</code>. Importer slik: <code>import X from '$lib/X.svelte';</code>.</li>
			<li>Komponentnavn må starte med <strong>stor bokstav</strong> (<code>FilmKort</code>, ikke <code>filmKort</code>) — ellers tror Svelte at det er et HTML-element.</li>
			<li>CSS i en komponent er <strong>scoped</strong> som standard — stilene lekker ikke ut til andre komponenter.</li>
			<li>Når en prop heter det samme som variabelen kan du forkorte: <code>&lt;FilmKort &#123;film&#125; /&gt;</code> i stedet for <code>&lt;FilmKort film=&#123;film&#125; /&gt;</code>.</li>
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

	.film-list {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
</style>
