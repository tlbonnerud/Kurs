<script>
	import { hentInnlegg } from '$lib/api.js';

	let innlegg = $state([]);
	let laster = $state(true);
	let feil = $state(null);

	$effect(() => {
		hentInnlegg()
			.then((data) => { innlegg = data; laster = false; })
			.catch((err) => { feil = err.message; laster = false; });
	});
</script>

<main>
	<a href="/oppgaver" class="back">← Tilbake til oppgaver</a>

	<header>
		<span class="badge hard">Avansert</span>
		<h1>Oppgave 3 — API-kall via <code>$lib</code></h1>
		<p class="subtitle">Hent data fra et eksternt API ved hjelp av en hjelpefunksjon i <code>src/lib</code>, og vis resultatet på siden.</p>
	</header>

	<section>
		<h2>Bakgrunn</h2>
		<p><code>src/lib/</code>-mappen er et spesielt sted i SvelteKit der du lagrer delt kode som kan importeres overalt i appen med <code>$lib</code>-aliaset. Det er god praksis å legge API-kall her istedenfor direkte i siden.</p>

		<div class="example-box">
			<p class="example-label">src/lib/api.js</p>
			<pre><code>export async function hentInnlegg() &#123;
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
  if (!res.ok) throw new Error('Klarte ikke hente innlegg');
  return res.json();
&#125;</code></pre>
		</div>

		<p>Deretter importerer du og kaller funksjonen i siden din:</p>
		<pre><code>&lt;script&gt;
  import &#123; hentInnlegg &#125; from '$lib/api.js';

  let innlegg = $state([]);

  $effect(() =&gt; &#123;
    hentInnlegg().then((data) =&gt; &#123; innlegg = data; &#125;);
  &#125;);
&lt;/script&gt;

&#123;#each innlegg as post&#125;
  &lt;h3&gt;&#123;post.title&#125;&lt;/h3&gt;
&#123;/each&#125;</code></pre>

		<p><code>$state()</code> er Svelte 5 sin måte å lage reaktive variabler på. <code>$effect()</code> kjøres automatisk når komponenten lastes.</p>
	</section>

	<section>
		<h2>Live eksempel</h2>
		<p>Innlegg hentet fra <code>jsonplaceholder.typicode.com</code>:</p>

		{#if laster}
			<p class="status">Henter data...</p>
		{:else if feil}
			<p class="status error">Feil: {feil}</p>
		{:else}
			<div class="post-list">
				{#each innlegg as post}
					<div class="post-card">
						<span class="post-id">#{post.id}</span>
						<h3>{post.title}</h3>
						<p>{post.body}</p>
					</div>
				{/each}
			</div>
		{/if}
	</section>

	<section>
		<h2>Oppgaven</h2>
		<ol>
			<li>Se gjennom <code>src/lib/api.js</code> — der finner du allerede to funksjoner.</li>
			<li>Importer og bruk <code>hentBrukere()</code> istedenfor <code>hentInnlegg()</code>.</li>
			<li>Vis navn og e-post for hver bruker i en liste.</li>
			<li><strong>Bonus:</strong> Legg til en lasteindikator og feilhåndtering med <code>{'{#if}'}</code> / <code>{'{:else if}'}</code>.</li>
		</ol>
	</section>

	<section>
		<h2>Tips</h2>
		<ul>
			<li>Du kan også gjøre API-kallet direkte i <code>&lt;script&gt;</code> uten lib, men lib gir bedre struktur og gjenbruk.</li>
			<li>For server-side henting kan du bruke <code>+page.server.js</code> med en <code>load</code>-funksjon — da kjøres kallet på serveren.</li>
			<li>Bruk nettleserens DevTools → Network for å se selve API-kallet.</li>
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

	.status { color: var(--text-tertiary); font-style: italic; }
	.status.error { color: #e04545; }

	.post-list { display: flex; flex-direction: column; gap: 0.75rem; }

	.post-card {
		background: var(--bg-elevated);
		border: 1px solid var(--border);
		border-radius: 8px;
		padding: 1rem 1.25rem;
	}

	.post-id {
		font-size: 0.75rem;
		color: #e04545;
		font-weight: 600;
		font-family: 'Fira Code', ui-monospace, monospace;
	}

	.post-card h3 {
		font-size: 0.975rem;
		color: var(--text-primary);
		margin: 0.25rem 0 0.4rem;
		text-transform: capitalize;
	}

	.post-card p {
		color: var(--text-secondary-muted);
		font-size: 0.875rem;
		margin: 0;
	}
</style>
