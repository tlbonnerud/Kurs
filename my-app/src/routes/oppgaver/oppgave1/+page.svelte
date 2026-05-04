<main>
	<a href="/oppgaver" class="back">← Tilbake til oppgaver</a>

	<header>
		<span class="badge easy">Enkel</span>
		<h1>Oppgave 1 — Routes, Layout og Lenker</h1>
		<p class="subtitle">Bygg en flersidig app fra bunnen av i ditt eget prosjekt ved å bruke SvelteKit sin mappebaserte routing og <code>+layout.svelte</code>.</p>
	</header>

	<section>
		<h2>Bakgrunn</h2>
		<p>I SvelteKit er URL-strukturen direkte knyttet til mappestrukturen inne i <code>src/routes/</code>. Hver mappe = en rute. Filen <code>+page.svelte</code> er innholdet på den siden.</p>

		<div class="example-box">
			<p class="example-label">Mappestruktur → URL</p>
			<pre><code>src/routes/
├── +layout.svelte       ← vises på alle sider
├── +page.svelte         → /
├── om/
│   └── +page.svelte     → /om
└── kontakt/
    └── +page.svelte     → /kontakt</code></pre>
		</div>

		<p><code>+layout.svelte</code> er felles ramme for alle undersider. Du bruker <code>{'{@render children()}'}</code> som plassholder for sidens eget innhold.</p>
	</section>

	<section>
		<h2>Oppgaven</h2>
		<ol>
			<li>Opprett <code>src/routes/om/+page.svelte</code> med litt tekst om deg selv.</li>
			<li>Opprett <code>src/routes/kontakt/+page.svelte</code> med kontaktinformasjon.</li>
			<li>Rediger <code>src/routes/+layout.svelte</code> og legg til en nav med lenker til alle tre sidene. Gjerne design en litt fin topbar</li>
		</ol>
	</section>

	<section>
		<h2>Eksempel — <code>+layout.svelte</code></h2>
		<pre><code>&lt;script&gt;
  let &#123; children &#125; = $props();
&lt;/script&gt;

&lt;nav&gt;
  &lt;a href="/"&gt;Hjem&lt;/a&gt;
  &lt;a href="/om"&gt;Om meg&lt;/a&gt;
  &lt;a href="/kontakt"&gt;Kontakt&lt;/a&gt;
&lt;/nav&gt;

&#123;@render children()&#125;

&lt;style&gt;
  nav &#123; display: flex; gap: 1rem; padding: 1rem; &#125;
  a &#123; text-decoration: none; color: #333; &#125;
&lt;/style&gt;</code></pre>

		<p>Og <code>src/routes/om/+page.svelte</code> — sider kan også ha en <code>&lt;script&gt;</code>-blokk med variabler du kan vise i markup-en:</p>
		<pre><code>&lt;script&gt;
  let navn = $state('Sondre');
&lt;/script&gt;

&lt;h1&gt;Om meg&lt;/h1&gt;
&lt;p&gt;Hei! Jeg heter &#123;navn&#125; og lærer SvelteKit.&lt;/p&gt;

&lt;label&gt;
  Endre navn:
  &lt;input bind:value=&#123;navn&#125; /&gt;
&lt;/label&gt;</code></pre>

		<p>Krøllparenteser (<code>&#123;navn&#125;</code>) setter inn verdien av variabelen i HTML-en. <code>$state(...)</code> gjør variabelen <strong>reaktiv</strong>, og <code>bind:value</code> kobler input-feltet til variabelen begge veier — skriv i feltet, så oppdaterer overskriften seg automatisk.</p>
	</section>

	<section>
		<h2>Tips</h2>
		<ul>
			<li>Mappenavnet er alltid URL-en: <code>src/routes/om/</code> → <code>/om</code>.</li>
			<li>Du kan neste mapper: <code>routes/blogg/post/</code> → <code>/blogg/post</code>.</li>
			<li>Layout-filer er hierarkiske — en <code>+layout.svelte</code> i <code>routes/om/</code> gjelder bare <code>/om</code> og undersidene der.</li>
			<li>SvelteKit oppdaterer siden uten full reload når du klikker på lenker.</li>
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
