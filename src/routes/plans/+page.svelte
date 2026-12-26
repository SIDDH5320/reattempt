<script lang="ts">
	import { resolve } from '$app/paths';
	import { plans, plansOpen } from '#lib/config/plans.js';
	import { site } from '#lib/config/site.js';
	import Button from '#lib/ui/Button.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Seo from '#lib/ui/Seo.svelte';
</script>

<Seo title="Plans | {site.name}" description="Four planned options for SSB practice, from free to ₹249. Pay once, no renewal. Plans are not open yet." path="/plans/" />
<Header />
<main class="wrap pt-10 pb-16 lg:pt-16">
	<h1 class="display display-xl text-big">When is your SSB?</h1>
	{#if !plansOpen}<p class="mt-6 text-[19px] max-w-[46ch]"><b class="font-extrabold">Plans are not open yet, so there is nothing to pay today.</b> These are the planned prices. Pay once, no renewal.</p>{/if}
	<ul class="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4 xl:items-start">
		{#each plans as p (p.code)}
			<li class={["plan", { pick: p.pick }]}>
				{#if p.pick}<span class="tag">Our pick for most people</span>{/if}
				<h2>{p.when}</h2>
				<p>{p.name}{p.days ? `, ${p.days} days` : ''}</p>
				<strong>{p.price ? `₹${p.price}` : 'Free'}</strong>
				<ul>
					{#each p.gets as g (g)}<li><svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M1 7l5 5L17 1" /></svg>{g}</li>{/each}
				</ul>
			</li>
		{/each}
	</ul>
	<p class="mt-8 max-w-[60ch]">Marking your own answers, writing them again, paper mode and all four themes are part of every plan, free included.</p>
	<div class="mt-8"><Button href={resolve('try/')} arrow>Try one word, free</Button></div>
</main>
<Footer />

<style>
	.plan { border: 2.5px solid currentColor; border-radius: 13px; padding: 22px; }
	h2 { font-weight: 900; font-size: 25px; letter-spacing: -0.03em; line-height: 1.1; }
	strong { display: block; font-weight: 900; font-size: 52px; letter-spacing: -0.04em; line-height: 1; margin: 18px 0 16px; }
	.plan ul { display: grid; gap: 9px; }
	.plan ul li { display: flex; gap: 11px; line-height: 1.35; }
	.plan svg { flex: none; margin-top: 5px; }
	.pick { background: var(--sheet); color: var(--ink); border-color: var(--sheet); box-shadow: 0 26px 40px -16px var(--shade); }
	.tag { display: inline-block; background: var(--ink); color: var(--sheet); border-radius: 6px; font-weight: 750; font-size: 14.5px; padding: 5px 10px; margin-bottom: 12px; }
</style>
