<script lang="ts">
	import { onMount } from 'svelte';
	import { replaceState } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { freeTries, namesOf, openNames as open, waiting } from '#lib/config/drill.js';
	import { foldersOf } from '#lib/config/folders.js';
	import { extras, freeMinutes, freeSet, kinds, plans, plansOpen, priceOf, setNotes } from '#lib/config/plans.js';
	import { site } from '#lib/config/site.js';
	import Button from '#lib/ui/Button.svelte';
	import Contours from '#lib/ui/Contours.svelte';
	import Falling from '#lib/ui/Falling.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import { flow, liquid } from '#lib/ui/liquid.js';
	import Rise from '#lib/ui/Rise.svelte';
	import Roll from '#lib/ui/Roll.svelte';
	import { rise } from '#lib/ui/seen.js';
	import Seo from '#lib/ui/Seo.svelte';
	import Wave from '#lib/ui/Wave.svelte';

	let chosen = $state((plans.find((p) => p.pick) ?? plans[0]).code);
	const plan = $derived(plans.find((p) => p.code === chosen) ?? plans[0]);
	/** How many of each test a plan holds, the same totals as the folders on Home. */
	const totals = plans.map(foldersOf);
	const adds = $derived(extras.filter((x) => plan.extras.includes(x.id)).map((x) => x.long));
	const small = kinds.filter((k) => k.id !== 'full');
	const sets = kinds.filter((k) => k.id === 'mini' || k.id === 'full');
	const most = Math.max(...plans.map((p) => p.counts.full));
	/** The liquid in the big tile rises to the number of full sets. */
	let fill = $state(0);
	let t = $state(0);
	const waves = (el: Element) => flow(el, (now) => {
		t = now;
		const goal = plan.counts.full / most;
		fill += (goal - fill) * 0.18;
	});
	$effect(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) fill = plan.counts.full / most;
	});
	const top = Math.max(...plans.map((p) => p.price));

	// The chosen plan sits in the address, so /plans/#josh can be shared.
	onMount(() => {
		const read = () => {
			const asked = location.hash.slice(1);
			if (plans.some((p) => p.code === asked)) chosen = asked;
		};
		read();
		addEventListener('hashchange', read);
		return () => removeEventListener('hashchange', read);
	});
</script>

{#snippet tick()}<svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="3.4" aria-hidden="true"><path d="M1 7l5 5L17 1" /></svg><span class="sr-only">Yes</span>{/snippet}

{#snippet amount(n: number)}{#if n}{n}{:else}<span aria-hidden="true">-</span><span class="sr-only">Not included</span>{/if}{/snippet}

<Seo title="Plans | {site.name}" description="Four planned options for SSB practice, from free to ₹{top}. Pay once, no renewal. Plans are not open yet." path="/plans/" />
<Header />
<main id="main" class="relative">
	<Falling top={68} />
	<div class="wrap hero relative">
		<h1 class="display display-xl text-big">When is your SSB?</h1>
		<fieldset>
			<legend class="sr-only">When is your SSB?</legend>
			{#each plans as p (p.code)}
				<label class="when" id={p.code}>
					<input class="sr-only" type="radio" name="when" value={p.code} bind:group={chosen} onchange={() => replaceState(`#${p.code}`, {})} />
					<span>{p.when}</span>
				</label>
			{/each}
		</fieldset>

		<section class="pass" aria-label="The plan for you">
			<div class="head" aria-live="polite">
				<div>{#if plan.pick}<span class="tag">Our pick</span>{/if}<h2>{plan.name}</h2><p>{plan.days ? `${plan.days} days, about ₹${(plan.price / plan.days).toFixed(2)} a day` : `About ${freeMinutes} minutes`}</p></div>
				<strong><Roll value={priceOf(plan)} /></strong>
			</div>
			{#if !plansOpen}<p class="soon"><b>{plan.price ? 'Not open yet, so nothing to pay today.' : 'You can start this today.'}</b> {plan.price ? 'This is the planned price. Pay once, no renewal.' : `${open} are open now. ${waiting.length ? `${namesOf(waiting)} will join when the pictures are ready.` : ''}`}</p>{/if}
			<div class="go"><Button href={resolve('drill/')} arrow>Start the free set</Button></div>
			{#if plan.price}
				<ul class="tiles">
					<li class="full" {@attach waves}>
						<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={liquid(1 - fill * 0.86, t / 2, 6)} /></svg>
						<b><Roll value={plan.counts.full} /></b><span>Full {plan.counts.full === 1 ? 'set' : 'sets'}</span>
					</li>
					{#each small as k (k.id)}<li><b><Roll value={plan.counts[k.id]} /></b>{k.name}</li>{/each}
				</ul>
			{:else}
				<ul class="tiles four">
					{#each freeSet as f, i (f.name)}<li style="--i:{i}"><b>{f.count}</b>{f.name}</li>{/each}
				</ul>
			{/if}
			<p class="docs">{plan.docs === 'Full + sheets' ? 'Full docs with printable sheets' : `${plan.docs} docs`}{adds.length ? `, ${namesOf(adds)}` : ''}</p>
		</section>
	</div>
	<Wave />

	<section class="pale relative">
		<Falling />
		<Contours />
		<div class="wrap relative pt-12 pb-20 lg:pt-20 lg:pb-28">
			<h2 class="display display-xl max-w-[13ch]"><Rise text="Free is small on purpose" /></h2>
			<p class="mt-6 text-lead max-w-[48ch]">Five answers you mark properly teach more than sixty you forget. The free set will take about {freeMinutes} minutes. Then you mark every answer and write the weak ones again. You get {freeTries} tries at each test.</p>
			<ul class="free">
				{#each freeSet as t, i (t.name)}<li {@attach rise(i * 80, 60)}><b>{t.count}</b><span><strong>{t.name}</strong>{t.unit}</span></li>{/each}
			</ul>

			<h2 class="display display-l mt-20 lg:mt-28">Compare all four</h2>
			<table>
				<thead>
					<tr><td></td>{#each plans as p (p.code)}<th scope="col" class={{ pick: p.pick }}><b>{priceOf(p)}</b><span>{p.name}</span></th>{/each}</tr>
				</thead>
				<tbody>
					<tr><th scope="row">Days</th>{#each plans as p (p.code)}<td class={{ pick: p.pick }}>{p.days || '-'}</td>{/each}</tr>
					{#each totals[0] as f, i (f.name)}
						<tr><th scope="row">{f.name}<small>{totals[3][i].unit}</small></th>{#each plans as p, n (p.code)}<td class={{ pick: p.pick }}>{@render amount(totals[n][i].total)}</td>{/each}</tr>
					{/each}
					{#each sets as k (k.id)}
						<tr><th scope="row">{k.name}</th>{#each plans as p (p.code)}<td class={{ pick: p.pick }}>{@render amount(p.counts[k.id])}</td>{/each}</tr>
					{/each}
					<tr><th scope="row">Docs</th>{#each plans as p (p.code)}<td class={["words", { pick: p.pick }]}>{p.docs}</td>{/each}</tr>
					{#each extras as x (x.id)}
						<tr><th scope="row">{#if x.to}<a class="link inline-flex items-center min-h-11" href={resolve(x.to)}>{x.name}</a>{:else}{x.name}{/if}</th>{#each plans as p (p.code)}{const has = $derived(p.extras.includes(x.id))}<td class={{ pick: p.pick, none: !has }}>{#if has}{@render tick()}{:else}No{/if}</td>{/each}</tr>
					{/each}
				</tbody>
			</table>
			<div class="mt-8 grid gap-3 max-w-[64ch]">
				<p>The numbers for each test are the plan's total. They include the free set, mini drills and full sets.</p>
				{#each setNotes as n (n)}<p>{n}</p>{/each}
				{#each extras as x (x.id)}{#if x.note}<p>{x.note}</p>{/if}{/each}
				<p class="font-bold">Marking your own answers, writing them again, paper mode and all four themes are part of every plan, free included.</p>
			</div>
		</div>
	</section>
</main>
<Footer />

<style>
	/* ---- Pick a date, see one plan ---- */
	.hero { padding-top: 16px; padding-bottom: 84px; }
	fieldset { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 16px; }
	/* A link such as /plans/#josh picks the plan without scrolling past the heading. */
	.when { scroll-margin-top: 100vh; display: flex; align-items: center; min-height: 56px; padding: 8px 14px; border: 2.5px solid currentColor; border-radius: 11px; font-weight: 800; font-size: 16.5px; line-height: 1.15; cursor: pointer; transition: background-color 0.25s, color 0.25s; }
	.when:has(:checked) { background: var(--tx); color: var(--bg); border-color: var(--tx); }
	.when:has(:focus-visible) { outline: 3px solid var(--tx); outline-offset: 3px; }

	.pass { --btn: var(--ink); --btn-tx: var(--paper); margin-top: 14px; padding: 16px; border-radius: 18px; background: var(--sheet); color: var(--ink); box-shadow: 0 30px 46px -18px var(--shade); }
	.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; }
	.pass h2 { font-weight: 900; font-size: 21px; letter-spacing: -0.02em; line-height: 1.1; }
	.tag { display: inline-block; margin-bottom: 7px; padding: 3px 8px; border-radius: 6px; background: var(--ink); color: var(--sheet); font-weight: 750; font-size: 13px; line-height: 1.3; }
	.head p { font-size: 14.5px; line-height: 1.3; margin-top: 4px; }
	.head strong { font-weight: 900; font-stretch: 112%; font-size: clamp(46px, 13.5vw, 76px); letter-spacing: -0.05em; line-height: 0.9; }
	.soon { font-size: 14.5px; line-height: 1.35; margin-top: 12px; }
	.go { margin-top: 12px; }
	.go :global(.btn) { width: 100%; }
	.tiles { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-top: 12px; }
	.tiles li:nth-child(n + 2) { grid-column: span 2; } .tiles li:nth-child(n + 5) { grid-column: span 3; }
	.tiles.four { grid-template-columns: 1fr 1fr; } .tiles.four li { grid-column: auto; }
	.tiles li { display: flex; flex-direction: column; justify-content: space-between; min-height: 82px; padding: 11px 12px 10px; border-radius: 12px; background: var(--paper); font-weight: 750; font-size: 14px; line-height: 1.15; }
	.tiles.four li { min-height: 129px; background: var(--accent); color: var(--accent-ink); animation: grow 0.4s calc(var(--i) * 0.04s) both var(--pop); }
	.tiles .full { position: relative; grid-column: 1 / -1; flex-direction: row; align-items: center; min-height: 96px; background: var(--line); color: var(--accent-ink); overflow: hidden; font-size: 20px; font-weight: 900; letter-spacing: -0.02em; }
	.full svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: var(--accent); }
	.full :is(b, span) { position: relative; } .tiles .full b { font-size: 68px; }
	.tiles b { font-weight: 900; font-size: 38px; letter-spacing: -0.05em; line-height: 0.9; }
	.docs { margin-top: 12px; font-weight: 700; font-size: 15.5px; line-height: 1.3; }
	@keyframes grow { from { transform: scale(0.8); opacity: 0; } }

	@media (min-width: 1000px) {
		.hero { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); grid-template-rows: auto 1fr; column-gap: 56px; padding-top: 28px; padding-bottom: 92px; }
		h1 { font-size: clamp(76px, 7.6vw, 108px); }
		fieldset { display: block; margin-top: 26px; }
		.when { width: fit-content; min-height: 0; padding: 3px 0; border: 0; border-radius: 6px; font-weight: 900; font-stretch: 112%; font-size: clamp(38px, 3.9vw, 56px); letter-spacing: -0.035em; line-height: 1.08; white-space: nowrap; opacity: 0.72; transition: opacity 0.25s, transform 0.45s var(--pop); }
		.when:hover { opacity: 1; }
		.when:has(:checked) { background: none; color: var(--big); opacity: 1; transform: translateX(10px); }
		.pass { grid-column: 2; grid-row: 1 / 3; align-self: start; margin-top: 0; padding: 24px; }
		.pass h2 { font-size: 27px; }
		.head p, .soon, .docs { font-size: 16px; }
		.head strong { font-size: clamp(88px, 8.4vw, 120px); }
		.tiles li { min-height: 92px; padding: 13px 15px 12px; font-size: 16px; }
		.tiles.four li { min-height: 146px; }
		.tiles b { font-size: 46px; } .tiles .full { min-height: 112px; font-size: 24px; } .tiles .full b { font-size: 84px; }
	}

	/* ---- The free set ---- */
	.free { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 40px; }
	.free li { display: flex; flex-direction: column; justify-content: space-between; min-height: 190px; padding: 16px; border-radius: 18px; background: var(--accent); color: var(--accent-ink); }
	.free b { font-weight: 900; font-stretch: 112%; font-size: clamp(66px, 13vw, 190px); letter-spacing: -0.05em; line-height: 0.8; }
	.free span { font-size: 16px; line-height: 1.25; margin-top: 18px; }
	.free strong { display: block; font-weight: 900; font-size: 25px; letter-spacing: -0.03em; }
	@media (min-width: 900px) {
		.free { grid-template-columns: repeat(4, 1fr); gap: 16px; }
		.free li { min-height: 300px; padding: 26px 24px 22px; }
		.free span { font-size: 18px; } .free strong { font-size: 32px; }
	}

	/* ---- Compare ---- */
	table { width: 100%; table-layout: fixed; border-collapse: collapse; margin-top: 28px; font-variant-numeric: tabular-nums; }
	tr > :first-child { width: 27%; text-align: left; padding-left: 0; }
	th, td { padding: 12px 3px; text-align: center; border-bottom: 2px solid var(--line); font-size: 14px; line-height: 1.2; overflow-wrap: break-word; }
	tbody th { font-weight: 700; }
	tbody th small { display: block; font-weight: 500; font-size: 0.86em; }
	tbody td { font-weight: 900; font-size: 20px; }
	tbody td svg { display: inline-block; }
	td.words, tbody tr:first-child td { font-weight: 750; font-size: 14px; }
	td.none { font-weight: 500; font-size: 15px; }
	thead th b { display: block; font-weight: 900; font-size: 20px; letter-spacing: -0.04em; }
	thead th span { font-size: 11px; font-weight: 700; }
	.pick { background: var(--sheet); }
	thead .pick { border-radius: 12px 12px 0 0; }
	@media (min-width: 700px) {
		th, td { padding: 15px 10px; font-size: 18px; }
		tbody td { font-size: 26px; }
		td.words, tbody tr:first-child td, td.none { font-size: 18px; }
		thead th b { font-size: 40px; line-height: 1.1; } thead th span { font-size: 15px; }
	}
	/* Phones: smaller type. */
	@media (max-width: 699px) {
		.when { min-height: 50px; font-size: 15px; }
		.pass h2 { font-size: 19px; }
		.tiles li { min-height: 70px; }
		.tiles.four li { min-height: 104px; }
		.tiles b { font-size: 29px; }
		.tiles .full { min-height: 78px; font-size: 17px; }
		.tiles .full b { font-size: 50px; }
		.docs { font-size: 14.5px; }
		.free li { min-height: 146px; }
		.free span { font-size: 14.5px; }
		.free strong { font-size: 20px; }
		tbody td { font-size: 17px; }
		thead th b { font-size: 17px; }
	}
</style>
