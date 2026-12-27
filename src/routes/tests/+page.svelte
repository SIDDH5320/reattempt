<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/config/site.js';
	import { rounds } from '#lib/config/drill.js';
	import { tests } from '#lib/config/tests.js';
	import Button from '#lib/ui/Button.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Seo from '#lib/ui/Seo.svelte';
	import Vehicle from '#lib/ui/Vehicle.svelte';
	import Wave from '#lib/ui/Wave.svelte';
	const open = rounds.map((r) => r.name).join(' and ');
</script>

<Seo title="SSB tests you can practise: WAT, SRT, TAT, PPDT, GPE | {site.name}" description="How each SSB practice test will run here: what you do and how long you get for WAT, SRT, TAT, SD, PPDT, GPE, Lecturette and interview practice." path="/tests/" />
<Header />
<main id="main" class="relative overflow-x-clip">
	<div class="ride"><Vehicle /></div>
	<div class="wrap relative pt-10 pb-24 lg:pt-16 lg:pb-28">
		<h1 class="display display-xl text-big max-w-[12ch]">Eight ways to meet the clock</h1>
		<p class="mt-6 text-[19px] max-w-[46ch]">The full tests are being prepared. Here is how each one will run. {open} are open today in the free set.</p>
		<div class="mt-8"><Button href={resolve('drill/')} arrow>Start the free set</Button></div>
	</div>
	<Wave />
	<div class="pale relative">
		<div class="wrap pt-6 pb-20">
			<ul>
				{#each tests as t (t.name)}
					<li class="grid lg:grid-cols-[1fr_1.2fr] gap-x-12 gap-y-3 py-8 border-b-2 border-line">
						<div><h2 class="display display-l">{t.name}</h2><p class="mt-1">{t.full}</p></div>
						<div class="text-[18px]"><p>{t.does}</p><p class="font-extrabold mt-1">{t.time}</p></div>
					</li>
				{/each}
			</ul>
			<p class="mt-8 max-w-[60ch]">These times follow the format commonly described by candidates. The board can change its tests, so always follow your call letter.</p>
		</div>
	</div>
</main>
<Footer />

<style>
	/* Laptops only: a phone needs the space for the button. */
	.ride { display: none; position: absolute; right: 0; top: 24px; width: 880px; height: 880px; transform: scale(0.58); transform-origin: 100% 0; pointer-events: none; }
	@media (min-width: 1200px) { .ride { display: block; } }
</style>
