<script>
	import CodeBlock from '$lib/CodeBlock.svelte';
</script>

<main>
	<header>
		<div class="glow" aria-hidden="true"></div>
		<p class="eyebrow" style="animation: fadeUp 500ms cubic-bezier(0.23,1,0.32,1) 50ms both">Velkommen til</p>
		<h1 style="animation: fadeUp 500ms cubic-bezier(0.23,1,0.32,1) 100ms both">Tord's SvelteKit Kurs</h1>
		<p class="subtitle" style="animation: fadeUp 500ms cubic-bezier(0.23,1,0.32,1) 150ms both">Lær å bygge moderne webapper med SvelteKit — steg for steg.</p>
		<a href="/oppgaver" class="cta" style="animation: fadeUp 500ms cubic-bezier(0.23,1,0.32,1) 200ms both">Se oppgavene →</a>
	</header>

	<section class="setup">
		<h2>Kom i gang</h2>
		<div class="steps">
			<div class="step" style="animation: fadeUp 450ms cubic-bezier(0.23,1,0.32,1) 250ms both">
				<div class="step-left">
					<div class="step-number">1</div>
					<div class="connector"></div>
				</div>
				<div class="step-content">
					<h3>Installer Node.js</h3>
					<p>Sjekk først om du allerede har Homebrew ved å kjøre i terminalen:</p>
					<CodeBlock code="brew --version" />
					<p>Får du et versjonsnummer er du klar — hopp til neste kommando. Får du <code>command not found</code>, installer Homebrew først:</p>
					<CodeBlock code={`/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`} />
					<p>Installer så Node.js:</p>
					<CodeBlock code="brew install node" />
					<p>Verifiser at det fungerte:</p>
					<CodeBlock code={`node -v\nnpm -v`} />
					<p class="tip">Foretrekker du å laste ned Node.js manuelt? Hent det fra <a href="https://nodejs.org" target="_blank">nodejs.org</a>.</p>
				</div>
			</div>

			<div class="step" style="animation: fadeUp 450ms cubic-bezier(0.23,1,0.32,1) 320ms both">
				<div class="step-left">
					<div class="step-number">2</div>
					<div class="connector"></div>
				</div>
				<div class="step-content">
					<h3>Naviger til ønsket mappe</h3>
					<CodeBlock code="cd Documents/Kurs" />
				</div>
			</div>

			<div class="step" style="animation: fadeUp 450ms cubic-bezier(0.23,1,0.32,1) 390ms both">
				<div class="step-left">
					<div class="step-number">3</div>
					<div class="connector"></div>
				</div>
				<div class="step-content">
					<h3>Opprett et SvelteKit-prosjekt</h3>
					<p>Om dere ikke er erfarene med ting som tailwind, ikke last ned masse "extentions"</p>
					<p>Bytt ut <code>my-app</code> med ditt eget navn:</p>
					<CodeBlock code="npx sv create my-app" />
				</div>
			</div>

			<div class="step last" style="animation: fadeUp 450ms cubic-bezier(0.23,1,0.32,1) 460ms both">
				<div class="step-left">
					<div class="step-number">4</div>
				</div>
				<div class="step-content">
					<h3>Start serveren</h3>
					<CodeBlock code={`cd my-app\nnpm install\nnpm run dev`} />
					<p>Åpne <a href="http://localhost:5173" target="_blank">localhost:5173</a> i nettleseren.</p>
				</div>
			</div>
		</div>
	</section>
</main>

<style>
	main { padding-top: 5rem; }

	/* Brand-moment: keep accent on the welcome eyebrow only here */
	header .eyebrow { color: var(--accent); }

	header {
		text-align: center;
		margin-bottom: 5rem;
		position: relative;
	}

	.glow {
		position: absolute;
		top: -60px;
		left: 50%;
		transform: translateX(-50%);
		width: 480px;
		height: 240px;
		background: radial-gradient(ellipse at center, rgba(255, 62, 0, 0.12) 0%, transparent 70%);
		pointer-events: none;
	}

	h1 {
		font-size: clamp(2rem, 5vw, 3rem);
		font-weight: 700;
		color: #fff;
		letter-spacing: -0.03em;
		line-height: 1.15;
		margin-bottom: 1rem;
	}

	.subtitle {
		max-width: 400px;
		margin: 0 auto 2rem;
	}

	.cta {
		display: inline-block;
		background: #ff3e00;
		color: #fff;
		text-decoration: none;
		font-size: 0.9rem;
		font-weight: 500;
		padding: 0.6rem 1.25rem;
		border-radius: 8px;
		transition: opacity 150ms ease-out, transform 150ms ease-out;
	}

	@media (hover: hover) and (pointer: fine) {
		.cta:hover { opacity: 0.85; text-decoration: none; }
	}

	.cta:active { transform: scale(0.97); opacity: 0.9; }

	/* Override global section h2 for the setup label */
	.setup h2 {
		color: var(--text-quaternary);
		margin-bottom: 2rem;
		border-bottom: none;
		padding-bottom: 0;
	}

	.steps { display: flex; flex-direction: column; }

	.step {
		display: flex;
		gap: 1.25rem;
	}

	.step-left {
		display: flex;
		flex-direction: column;
		align-items: center;
		flex-shrink: 0;
	}

	.step-number {
		width: 2rem;
		height: 2rem;
		background: #1a1a1a;
		border: 1px solid #2a2a2a;
		color: #ff3e00;
		font-weight: 700;
		font-size: 0.8rem;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		font-variant-numeric: tabular-nums;
	}

	.connector {
		width: 1px;
		flex: 1;
		min-height: 1.5rem;
		background: linear-gradient(to bottom, #2a2a2a, transparent);
		margin: 4px 0;
	}

	.step-content { padding-bottom: 2rem; }
	.step.last .step-content { padding-bottom: 0; }

	.step-content h3 {
		font-size: 0.95rem;
		font-weight: 600;
		color: #e0e0e0;
		margin-bottom: 0.4rem;
		padding-top: 0.3rem;
	}

	.step-content p:last-child { margin-bottom: 0; }

	.tip {
		font-size: 0.85rem;
		color: var(--text-tertiary);
		border-left: 2px solid var(--border-strong);
		padding-left: 0.75rem;
		margin-top: 0.5rem;
	}
</style>
