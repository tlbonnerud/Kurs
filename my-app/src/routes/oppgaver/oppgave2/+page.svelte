<script>
	let filmer = [
		{ tittel: 'Interstellar', år: 2014 },
		{ tittel: 'The Dark Knight', år: 2008 },
		{ tittel: 'Inception', år: 2010 },
		{ tittel: 'Oppenheimer', år: 2023 },
		{ tittel: 'Parasite', år: 2019 },
	];
</script>

<main>
	<a href="/oppgaver" class="back">← Tilbake til oppgaver</a>

	<header>
		<span class="badge medium">Middels</span>
		<h1>Oppgave 2 — Vise lister med <code>{'{#each}'}</code></h1>
		<p class="subtitle">Bruk Svelte sin innebygde looping-syntaks til å vise mange elementer fra en liste uten å gjenta kode.</p>
	</header>

	<section>
		<h2>Bakgrunn</h2>
		<p>Istedenfor å skrive ut hvert element manuelt lar <code>{'{#each}'}</code> deg loope over en liste og rendre samme HTML for hvert element.</p>

		<div class="example-box">
			<p class="example-label">Grunnleggende syntaks</p>
			<pre><code>&lt;script&gt;
  let frukter = ['Eple', 'Banan', 'Mango'];
&lt;/script&gt;

&#123;#each frukter as frukt&#125;
  &lt;p&gt;&#123;frukt&#125;&lt;/p&gt;
&#123;/each&#125;</code></pre>
		</div>

		<p>Hent ut indeksen (posisjon i listen) med et komma:</p>
		<pre><code>&#123;#each frukter as frukt, i&#125;
  &lt;p&gt;&#123;i + 1&#125;. &#123;frukt&#125;&lt;/p&gt;
&#123;/each&#125;</code></pre>

		<p>Loop over objekter med flere felt ved å destructure direkte:</p>
		<pre><code>&#123;#each filmer as &#123; tittel, år &#125;&#125;
  &lt;p&gt;&#123;tittel&#125; (&#123;år&#125;)&lt;/p&gt;
&#123;/each&#125;</code></pre>
	</section>

	<section>
		<h2>Komplett eksempel</h2>
		<p>Hele <code>+page.svelte</code> som rendrer kortene under:</p>
		<pre><code>&lt;script&gt;
  let filmer = [
    &#123; tittel: 'Interstellar', år: 2014 &#125;,
    &#123; tittel: 'The Dark Knight', år: 2008 &#125;,
    &#123; tittel: 'Inception', år: 2010 &#125;,
    &#123; tittel: 'Oppenheimer', år: 2023 &#125;,
    &#123; tittel: 'Parasite', år: 2019 &#125;,
  ];
&lt;/script&gt;

&lt;div class="film-list"&gt;
  &#123;#each filmer as &#123; tittel, år &#125;, i&#125;
    &lt;div class="film-card"&gt;
      &lt;span class="film-nr"&gt;&#123;i + 1&#125;&lt;/span&gt;
      &lt;div&gt;
        &lt;p class="film-tittel"&gt;&#123;tittel&#125;&lt;/p&gt;
        &lt;p class="film-år"&gt;&#123;år&#125;&lt;/p&gt;
      &lt;/div&gt;
    &lt;/div&gt;
  &#123;/each&#125;
&lt;/div&gt;

&lt;style&gt;
  .film-list &#123; display: flex; flex-direction: column; gap: 0.5rem; &#125;

  .film-card &#123;
    display: flex;
    align-items: center;
    gap: 1rem;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 0.75rem 1rem;
  &#125;

  .film-nr &#123;
    width: 1.75rem;
    height: 1.75rem;
    background: #f3f4f6;
    color: #d97706;
    font-weight: 700;
    font-size: 0.8rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  &#125;

  .film-tittel &#123; color: #111827; font-size: 0.95rem; font-weight: 500; margin: 0; &#125;
  .film-år &#123; color: #6b7280; font-size: 0.8rem; margin: 0; &#125;
&lt;/style&gt;</code></pre>

		<p>Resultatet:</p>
		<div class="film-list">
			{#each filmer as { tittel, år }, i}
				<div class="film-card">
					<span class="film-nr">{i + 1}</span>
					<div>
						<p class="film-tittel">{tittel}</p>
						<p class="film-år">{år}</p>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section>
		<h2>Oppgaven</h2>
		<ol>
			<li>Lag en liste med objekter i <code>&lt;script&gt;</code> — valgfritt tema (byer, artister, matretter...).</li>
			<li>Hvert objekt skal ha minst to felt, f.eks. <code>navn</code> og <code>land</code>.</li>
			<li>Vis alle elementene på siden med <code>{'{#each}'}</code> og vis begge feltene.</li>
			<li>Vis nummeret til hvert element ved bruk av indeksen.</li>
			<li><strong>Bonus:</strong> Legg til et <code>{'{#if}'}</code> inni loopen — f.eks. vis en stjerne ⭐ bak favorittene dine.</li>
		</ol>
	</section>

	<section>
		<h2>Tips</h2>
		<ul>
			<li>Husk å lukke blokken med <code>{'{/each}'}</code>.</li>
			<li>Du kan ha hvilken som helst HTML inni en <code>{'{#each}'}</code>-blokk, inkludert kort, tabeller, bilder.</li>
			<li>For tomme lister: bruk <code>{'{:else}'}</code> rett før <code>{'{/each}'}</code> — da vises en fallback-tekst.</li>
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

	h1 code { font-size: 0.85em; }

	.film-list { display: flex; flex-direction: column; gap: 0.5rem; }

	.film-card {
		display: flex;
		align-items: center;
		gap: 1rem;
		background: #111;
		border: 1px solid #1c1c1c;
		border-radius: 8px;
		padding: 0.75rem 1rem;
	}

	.film-nr {
		width: 1.75rem;
		height: 1.75rem;
		background: #1c1c1c;
		color: #e6850e;
		font-weight: 700;
		font-size: 0.8rem;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		font-variant-numeric: tabular-nums;
	}

	.film-tittel {
		color: #e0e0e0;
		font-size: 0.95rem;
		font-weight: 500;
		margin: 0;
	}

	.film-år {
		color: #999;
		font-size: 0.8rem;
		margin: 0;
	}
</style>
