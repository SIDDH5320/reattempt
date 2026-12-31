<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/config/site.js';
	import { piqFree } from '#lib/config/plans.js';
	import { openNames as open, rounds } from '#lib/config/drill.js';
	import { groups, tests } from '#lib/config/tests.js';
	import Button from '#lib/ui/Button.svelte';
	import Contours from '#lib/ui/Contours.svelte';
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
	<div class="ride"><Vehicle /></div>
	<div class="wrap relative pt-10 pb-24 lg:pt-16 lg:pb-28">
		<h1 class="display display-xl text-big max-w-[12ch]">Eight ways to meet the clock</h1>
		<p class="mt-6 text-lead max-w-[46ch]">The full tests are being prepared. Here is how each one will run. {open} are open today in the free set.</p>
		<div class="mt-8 flex flex-wrap gap-3"><Button href={resolve('drill/')} arrow>Start the free set</Button><Button href={resolve('piq/')} kind="line">PIQ practice</Button></div>
		<p class="mt-4 max-w-[46ch]">PIQ practice: fill a short form and see the questions it can bring. {piqFree}</p>
	</div>
	{#each groups as g, n (g)}
		{@render edge(n)}
		<section class={["relative", { pale: n % 2 === 0 }]}>
			<Contours />
			<div class="wrap relative pt-14 pb-20 lg:pt-20 lg:pb-28">
				<h2 class="text-lead font-bold">{g}</h2>
				<ul>
					{#each tests.filter((t) => t.group === g) as t (t.name)}
						<li>
							<div class="sample" {@attach rise(0, 50)}><Sample name={t.name} /></div>
							<div>
								<h3 class="display"><Rise text={t.name} /></h3>
								<p class="font-bold text-[length:var(--fs-body)]">{t.full}</p>
								<p class="mt-3 text-lead max-w-[36ch]">{t.does}</p>
								<p class="mt-2 text-lead font-extrabold">{t.time}</p>
								{#if ready.has(t.name)}<div class="mt-5"><Button href={`${resolve('drill/')}?test=${t.name.toLowerCase()}`} arrow>Try {t.name} free</Button></div>{/if}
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
	li { display: grid; gap: 22px; padding-block: 40px; }
	li + li { border-top: 2.5px solid color-mix(in srgb, currentColor 22%, transparent); }
	h3 { font-size: clamp(44px, 26vw - 52px, 150px); line-height: 0.92; margin-bottom: 8px; }
	/* The sample sits on a pale card, so its colours work on every band. */
	.sample { border-radius: 18px; padding: 22px; background: var(--sheet); }
	@media (min-width: 900px) {
		li { grid-template-columns: 1fr 1.35fr; gap: 64px; align-items: center; padding-block: 56px; }
		li:nth-child(even) .sample { order: 2; }
		li:nth-child(even) { grid-template-columns: 1.35fr 1fr; }
		.sample { padding: 34px; }
	}
</style>
