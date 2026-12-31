<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/config/site.js';
	import { openFree } from '#lib/config/plans.js';
	import { openNames as open, rounds } from '#lib/config/drill.js';
	import { groups, tests } from '#lib/config/tests.js';
	import Button from '#lib/ui/Button.svelte';
	import Contours from '#lib/ui/Contours.svelte';
	import Falling from '#lib/ui/Falling.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Rise from '#lib/ui/Rise.svelte';
	import Sample from '#lib/ui/Sample.svelte';
	import { rise } from '#lib/ui/seen.js';
	import Seo from '#lib/ui/Seo.svelte';
	import Vehicle from '#lib/ui/Vehicle.svelte';
	import Wave from '#lib/ui/Wave.svelte';
	const ready = new Set<string>(rounds.map((r) => r.name));
</script>

<Seo title="SSB tests you can practise: WAT, SRT, TAT, PPDT, GPE | {site.name}" description="How each SSB practice test will run here: what you do and how long you get for WAT, SRT, TAT, SD, PPDT, GPE, Lecturette and interview practice." path="/tests/" />
{#snippet edge(n: number)}<Wave to={n % 2 ? 'theme' : 'pale'} />{/snippet}

<Header />
<main id="main" class="relative overflow-x-clip">
	<Falling top={68} />
	<div class="ride"><Vehicle /></div>
	<div class="wrap relative pt-8 pb-14 lg:pt-16 lg:pb-28">
		<h1 class="display display-xl text-big max-w-[12ch]">Eight ways to meet the clock</h1>
		<p class="mt-6 text-lead max-w-[46ch]">The full tests are being prepared. Here is how each one will run. {open} are open today in the free set.</p>
		<div class="mt-8 flex flex-wrap gap-3"><Button href={resolve('drill/')} arrow>Start the free set</Button><Button href={resolve('piq/')} kind="line">PIQ practice</Button></div>
		<p class="mt-4 max-w-[46ch]">PIQ practice: fill a short form and see the questions it can bring. {openFree} The same goes for <a class="link" href={resolve('news/')}>weekly news</a>.</p>
		<nav class="jump" aria-label="Jump to a test">
			{#each groups as g (g)}{#each tests.filter((t) => t.group === g) as t (t.name)}<a href="#{t.name.toLowerCase()}">{t.name}</a>{/each}{/each}
		</nav>
	</div>
	{#each groups as g, n (g)}
		{@render edge(n)}
		<section class={["relative", { pale: n % 2 === 0 }]}>
			<Falling />
			<Contours />
			<div class="wrap relative pt-10 pb-12 lg:pt-20 lg:pb-28">
				<h2 class="text-lead font-bold">{g}</h2>
				<ul>
					{#each tests.filter((t) => t.group === g) as t (t.name)}
						<li id={t.name.toLowerCase()}>
							<div class="sample" {@attach rise(0, 50)}><Sample name={t.name} /></div>
							<div class="words">
								<h3 class="display"><Rise text={t.name} /></h3>
								<div class="about">
									<p class="font-bold text-[length:var(--fs-body)]">{t.full}</p>
									<p class="mt-1 lg:mt-3 text-lead max-w-[36ch]">{t.does}</p>
									<p class="mt-2 text-lead font-extrabold">{t.time}</p>
								</div>
								{#if ready.has(t.name)}<div class="go"><Button href={`${resolve('drill/')}?test=${t.name.toLowerCase()}`} arrow>Try {t.name} free</Button></div>{:else}<p class="go text-text font-bold">Being prepared</p>{/if}
							</div>
						</li>
					{/each}
				</ul>
				{#if n === groups.length - 1}<p class="mt-12 max-w-[60ch]">These times follow the format commonly described by candidates. The board can change its tests, so always follow your call letter.</p>{/if}
			</div>
		</section>
	{/each}
</main>
<Footer />

<style>
	/* Laptops only: a phone needs the space for the button. */
	.ride { display: none; position: absolute; right: 0; top: 24px; width: 880px; height: 880px; transform: scale(0.58); transform-origin: 100% 0; pointer-events: none; }
	@media (min-width: 1200px) { .ride { display: block; } }
	.jump { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 26px; max-width: 620px; }
	.jump a { display: inline-flex; align-items: center; min-height: 44px; padding: 4px 13px; border: 2.5px solid currentColor; border-radius: 11px; font-weight: 800; font-size: 16px; transition: background-color var(--t-small), color var(--t-small); }
	.jump a:hover { background: var(--tx); color: var(--bg); }
	/* The menu may be on screen when a jump lands. */
	li { display: grid; gap: 14px; padding-block: 28px; scroll-margin-top: 56px; }
	.go { margin-top: 20px; }
	/* Phones: the name is large on its own line, with a small picture beside the words. */
	@media (max-width: 899px) {
		li { grid-template-columns: 116px 1fr; align-items: start; }
		.words { display: contents; }
		li h3 { grid-column: 1 / -1; order: -1; margin-bottom: 0; }
		.go { grid-column: 1 / -1; margin-top: 2px; }
		p.go { grid-column: 2; margin-top: -8px; }
	}
	li + li { border-top: 2.5px solid color-mix(in srgb, currentColor 22%, transparent); }
	h3 { font-size: clamp(44px, 26vw - 52px, 150px); line-height: 0.92; margin-bottom: 8px; }
	/* The sample sits on a pale card, so its colours work on every band. */
	.sample { border-radius: 12px; padding: 10px; background: var(--sheet); }
	@media (min-width: 900px) {
		li { grid-template-columns: 1fr 1.35fr; gap: 64px; align-items: center; padding-block: 56px; }
		li:nth-child(even) .sample { order: 2; }
		li:nth-child(even) { grid-template-columns: 1.35fr 1fr; }
		.sample { border-radius: 18px; padding: 34px; }
	}
</style>
