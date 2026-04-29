<script>
	let frukter = ['Eple', 'Banan', 'Appelsin', 'Mango', 'Druer'];
</script>

<main>
	<a href="/oppgaver" class="back">← Tilbake til oppgaver</a>

	<header>
		<span class="badge medium">Middels</span>
		<h1>Oppgave 2 — Vise lister med <code>{'{#each}'}</code></h1>
		<p class="subtitle">Bruk Svelte sin innebygde syntaks for å rendre mange elementer fra en liste uten å gjenta kode.</p>
	</header>

	<section>
		<h2>Bakgrunn</h2>
		<p>Istedenfor å skrive ut hvert element manuelt kan du bruke <code>{'{#each}'}</code> til å loope gjennom en liste. Dette er Svelte sin måte å gjøre det JavaScript kaller <code>.map()</code> i JSX.</p>

		<div class="example-box">
			<p class="example-label">Grunnleggende syntaks:</p>
			<pre><code>&lt;script&gt;
  let frukter = ['Eple', 'Banan', 'Appelsin'];
&lt;/script&gt;

&#123;#each frukter as frukt&#125;
  &lt;p&gt;&#123;frukt&#125;&lt;/p&gt;
&#123;/each&#125;</code></pre>
		</div>

		<p>Du kan også hente ut indeksen til hvert element:</p>
		<pre><code>&#123;#each frukter as frukt, i&#125;
  &lt;p&gt;&#123;i + 1&#125;. &#123;frukt&#125;&lt;/p&gt;
&#123;/each&#125;</code></pre>

		<p>Og du kan loope gjennom objekter med flere felt:</p>
		<pre><code>&lt;script&gt;
  let brukere = [
    &#123; navn: 'Tord', alder: 25 &#125;,
    &#123; navn: 'Kari', alder: 30 &#125;,
  ];
&lt;/script&gt;

&#123;#each brukere as bruker&#125;
  &lt;p&gt;&#123;bruker.navn&#125; er &#123;bruker.alder&#125; år&lt;/p&gt;
&#123;/each&#125;</code></pre>
	</section>

	<section>
		<h2>Live eksempel</h2>
		<p>Listen <code>frukter</code> rendres nedenfor med <code>{'{#each}'}</code>:</p>
		<ul class="fruit-list">
			{#each frukter as frukt, i}
				<li><span class="index">{i + 1}</span> {frukt}</li>
			{/each}
		</ul>
	</section>

	<section>
		<h2>Oppgaven</h2>
		<ol>
			<li>Lag en liste med minst 5 elementer i <code>&lt;script&gt;</code>-delen (f.eks. favorittfilmer, byer, eller hobbyer).</li>
			<li>Vis alle elementene på siden med <code>{'{#each}'}</code>.</li>
			<li>Vis nummeret til hvert element foran teksten (bruk indeksen).</li>
			<li><strong>Bonus:</strong> Lag en liste med objekter (f.eks. <code>{'{ tittel, år }'}</code>) og vis begge feltene.</li>
		</ol>
	</section>

	<section>
		<h2>Tips</h2>
		<ul>
			<li>Ikke glem å lukke blokken med <code>{'{/each}'}</code>.</li>
			<li>Du kan ha vilkårlig HTML inne i en <code>{'{#each}'}</code>-blokk.</li>
			<li>For betinget rendering finnes <code>{'{#if betingelse}'}</code> — nyttig å kombinere med <code>{'{#each}'}</code>.</li>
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


	.fruit-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.fruit-list li {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: #111;
		border: 1px solid #1c1c1c;
		border-radius: 6px;
		padding: 0.6rem 1rem;
		color: #ddd;
	}

	.index {
		width: 1.5rem;
		height: 1.5rem;
		background: #e6850e;
		color: #000;
		font-weight: 700;
		font-size: 0.8rem;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}
</style>
