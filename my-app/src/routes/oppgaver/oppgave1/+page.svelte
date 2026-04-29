<main>
	<a href="/oppgaver" class="back">← Tilbake til oppgaver</a>

	<header>
		<span class="badge easy">Enkel</span>
		<h1>Oppgave 1 — Routes, Layout og Lenker</h1>
		<p class="subtitle">Forstå hvordan SvelteKit bruker mappestruktur til å lage sider, og del felles elementer med <code>+layout.svelte</code>.</p>
	</header>

	<section>
		<h2>Bakgrunn</h2>
		<p>I SvelteKit bestemmer mappestrukturen inne i <code>src/routes/</code> hvilke URL-er som finnes i appen din. Hver mappe blir en rute, og filen <code>+page.svelte</code> inne i mappen er innholdet på den siden.</p>

		<div class="example-box">
			<p class="example-label">Eksempel på mappestruktur:</p>
			<pre><code>src/
└── routes/
    ├── +layout.svelte     ← deles på alle sider
    ├── +page.svelte       → localhost:5173/
    ├── om/
    │   └── +page.svelte   → localhost:5173/om
    └── kontakt/
        └── +page.svelte   → localhost:5173/kontakt</code></pre>
		</div>

		<p><code>+layout.svelte</code> er spesiell — alt du putter der (f.eks. en navigasjonsmeny) vises automatisk på alle undersider. Du bruker <code>{'{@render children()}'}</code> til å vise sidens eget innhold inne i layouten.</p>
	</section>

	<section>
		<h2>Oppgaven</h2>
		<ol>
			<li>Opprett en ny mappe <code>src/routes/om/</code> og legg til en <code>+page.svelte</code> med litt tekst om deg selv.</li>
			<li>Opprett en ny mappe <code>src/routes/kontakt/</code> med en <code>+page.svelte</code>.</li>
			<li>Legg til lenker i <code>+layout.svelte</code> slik at du kan navigere mellom sidene.</li>
		</ol>
	</section>

	<section>
		<h2>Eksempel — navigasjon i layout</h2>
		<p>Slik kan <code>src/routes/+layout.svelte</code> se ut:</p>
		<pre><code>&lt;script&gt;
  let &#123; children &#125; = $props();
&lt;/script&gt;

&lt;nav&gt;
  &lt;a href="/"&gt;Hjem&lt;/a&gt;
  &lt;a href="/om"&gt;Om meg&lt;/a&gt;
  &lt;a href="/kontakt"&gt;Kontakt&lt;/a&gt;
&lt;/nav&gt;

&#123;@render children()&#125;</code></pre>

		<p>Og en enkel <code>src/routes/om/+page.svelte</code>:</p>
		<pre><code>&lt;h1&gt;Om meg&lt;/h1&gt;
&lt;p&gt;Hei! Jeg heter Tord og lærer SvelteKit.&lt;/p&gt;</code></pre>
	</section>

	<section>
		<h2>Tips</h2>
		<ul>
			<li>Mappenavnet = URL-stien. <code>src/routes/om/</code> gir <code>/om</code>.</li>
			<li>Du kan neste mapper for dypere ruter: <code>routes/blogg/innlegg/</code> → <code>/blogg/innlegg</code>.</li>
			<li>Layout-filer er hierarkiske — en layout i <code>routes/blogg/</code> gjelder bare for blogg-sidene.</li>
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

</style>
