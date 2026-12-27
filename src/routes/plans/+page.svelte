<script lang="ts">
	import { onMount } from 'svelte';
	import { replaceState } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { rounds, waiting } from '#lib/config/drill.js';
	import { freeMinutes, freeSet, kinds, plans, plansOpen, priceOf, setNotes } from '#lib/config/plans.js';
	import { site } from '#lib/config/site.js';
	import Button from '#lib/ui/Button.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Seo from '#lib/ui/Seo.svelte';
	import Wave from '#lib/ui/Wave.svelte';

	let chosen = $state((plans.find((p) => p.pick) ?? plans[0]).code);
	const plan = $derived(plans.find((p) => p.code === chosen) ?? plans[0]);
	const open = rounds.map((r) => r.name).join(' and ');
	const tiles = $derived(plan.price ? kinds.map((k) => ({ name: k.name, count: plan.counts[k.id] })) : freeSet);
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

<Seo title="Plans | {site.name}" description="Four planned options for SSB practice, from free to ₹{top}. Pay once, no renewal. Plans are not open yet." path="/plans/" />
<Header />
<main id="main">
	<div class="wrap hero">
		<h1 class="display display-xl text-big">When is your SSB?</h1>
		<fieldset>
			<legend class="sr-only">When is your SSB?</legend>
			{#each plans as p (p.code)}
				<label class="when">
					<input class="sr-only" type="radio" name="when" value={p.code} bind:group={chosen} onchange={() => replaceState(`#${p.code}`, {})} />
					<span>{p.when}</span>
				</label>
			{/each}
		</fieldset>

		<section class="pass" aria-label="The plan for you">
			<div class="head" aria-live="polite">
				<div>{#if plan.pick}<span class="tag">Our pick</span>{/if}<h2>{plan.name}</h2><p>{plan.days ? `${plan.days} days, about ₹${(plan.price / plan.days).toFixed(2)} a day` : `About ${freeMinutes} minutes`}</p></div>
				{#key chosen}<strong>{priceOf(plan)}</strong>{/key}
			</div>
			{#if !plansOpen}<p class="soon"><b>{plan.price ? 'Not open yet, so nothing to pay today.' : 'You can start this today.'}</b> {plan.price ? 'This is the planned price. Pay once, no renewal.' : `${open} are open now. ${waiting.length ? `${waiting.join(' and ')} will join when the pictures are ready.` : ''}`}</p>{/if}
			<div class="go"><Button href={resolve('drill/')} arrow>Start the free set</Button></div>
			{#key chosen}
				<ul class={["tiles", { four: !plan.price }]}>
					{#each tiles as t, i (t.name)}<li style="--i:{i}"><b>{t.count}</b>{t.name}</li>{/each}
				</ul>
			{/key}
			<p class="docs">{plan.docs === 'Full + sheets' ? 'Full docs with printable sheets' : `${plan.docs} docs`}{plan.piq ? ', PIQ practice and mistake trends' : ''}</p>
		</section>
	</div>
	<Wave />

	<section class="pale">
		<div class="wrap pt-12 pb-20 lg:pt-20 lg:pb-28">
			<h2 class="display display-xl max-w-[13ch]">Free is small on purpose</h2>
			<p class="mt-6 text-[19px] max-w-[48ch]">Five answers you mark properly teach more than sixty you forget. The free set will take about {freeMinutes} minutes. Then you mark every answer and write the weak ones again.</p>
			<ul class="free">
				{#each freeSet as t (t.name)}<li><b>{t.count}</b><span><strong>{t.name}</strong>{t.unit}</span></li>{/each}
			</ul>

			<h2 class="display display-l mt-20 lg:mt-28">Compare all four</h2>
			<table>
				<thead>
					<tr><td></td>{#each plans as p (p.code)}<th scope="col" class={{ pick: p.pick }}><b>{priceOf(p)}</b><span>{p.name}</span></th>{/each}</tr>
				</thead>
				<tbody>
					<tr><th scope="row">Days</th>{#each plans as p (p.code)}<td class={{ pick: p.pick }}>{p.days || '-'}</td>{/each}</tr>
					<tr><th scope="row">Free set</th>{#each plans as p (p.code)}<td class={{ pick: p.pick }}>{@render tick()}</td>{/each}</tr>
					{#each kinds as k (k.id)}
						<tr><th scope="row">{k.name}</th>{#each plans as p (p.code)}<td class={[{ pick: p.pick, none: !p.counts[k.id] }]}>{p.counts[k.id]}</td>{/each}</tr>
					{/each}
					<tr><th scope="row">Docs</th>{#each plans as p (p.code)}<td class={["words", { pick: p.pick }]}>{p.docs}</td>{/each}</tr>
					<tr><th scope="row">PIQ practice, mistake trends</th>{#each plans as p (p.code)}<td class={{ pick: p.pick, none: !p.piq }}>{#if p.piq}{@render tick()}{:else}No{/if}</td>{/each}</tr>
				</tbody>
			</table>
			<div class="mt-8 grid gap-3 max-w-[64ch]">
				{#each setNotes as n (n)}<p>{n}</p>{/each}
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
	.when { display: flex; align-items: center; min-height: 56px; padding: 8px 14px; border: 2.5px solid currentColor; border-radius: 11px; font-weight: 800; font-size: 16.5px; line-height: 1.15; cursor: pointer; transition: background-color 0.25s, color 0.25s; }
	.when:has(:checked) { background: var(--tx); color: var(--bg); border-color: var(--tx); }
	.when:has(:focus-visible) { outline: 3px solid var(--tx); outline-offset: 3px; }

	.pass { --btn: var(--ink); --btn-tx: var(--paper); margin-top: 14px; padding: 16px; border-radius: 18px; background: var(--sheet); color: var(--ink); box-shadow: 0 30px 46px -18px var(--shade); }
	.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; }
	.pass h2 { font-weight: 900; font-size: 21px; letter-spacing: -0.02em; line-height: 1.1; }
	.tag { display: inline-block; margin-bottom: 7px; padding: 3px 8px; border-radius: 6px; background: var(--ink); color: var(--sheet); font-weight: 750; font-size: 13px; line-height: 1.3; }
	.head p { font-size: 14.5px; line-height: 1.3; margin-top: 4px; }
	.head strong { font-weight: 900; font-stretch: 104%; font-size: clamp(60px, 18vw, 76px); letter-spacing: -0.05em; line-height: 0.9; animation: grow 0.45s both var(--pop); transform-origin: 100% 100%; }
	.soon { font-size: 14.5px; line-height: 1.35; margin-top: 12px; }
	.go { margin-top: 12px; }
	.go :global(.btn) { width: 100%; }
	.tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 12px; }
	.tiles.four { grid-template-columns: 1fr 1fr; }
	.tiles li { display: flex; flex-direction: column; justify-content: space-between; min-height: 92px; padding: 11px 12px 10px; border-radius: 12px; background: var(--accent); color: var(--accent-ink); font-weight: 750; font-size: 14px; line-height: 1.15; animation: grow 0.4s calc(var(--i) * 0.04s) both var(--pop); }
	.tiles b { font-weight: 900; font-size: 46px; letter-spacing: -0.05em; line-height: 0.9; }
	.docs { margin-top: 12px; font-weight: 700; font-size: 15.5px; line-height: 1.3; }
	@keyframes grow { from { transform: scale(0.8); opacity: 0; } }

	@media (min-width: 1000px) {
		.hero { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); grid-template-rows: auto 1fr; column-gap: 56px; padding-top: 28px; padding-bottom: 92px; }
		h1 { font-size: clamp(76px, 7.6vw, 108px); }
		fieldset { display: block; margin-top: 26px; }
		.when { width: fit-content; min-height: 0; padding: 3px 0; border: 0; border-radius: 6px; font-weight: 900; font-stretch: 104%; font-size: clamp(38px, 3.9vw, 56px); letter-spacing: -0.035em; line-height: 1.08; white-space: nowrap; opacity: 0.72; transition: opacity 0.25s, transform 0.45s var(--pop); }
		.when:hover { opacity: 1; }
		.when:has(:checked) { background: none; color: var(--big); opacity: 1; transform: translateX(10px); }
		.pass { grid-column: 2; grid-row: 1 / 3; align-self: start; margin-top: 0; padding: 24px; }
		.pass h2 { font-size: 27px; }
		.head p, .soon, .docs { font-size: 16px; }
		.head strong { font-size: clamp(88px, 8.4vw, 120px); }
		.tiles li { min-height: 108px; padding: 13px 15px 12px; font-size: 16px; }
		.tiles b { font-size: 58px; }
	}

	/* ---- The free set ---- */
	.free { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 40px; }
	.free li { display: flex; flex-direction: column; justify-content: space-between; min-height: 190px; padding: 16px; border-radius: 18px; background: var(--accent); color: var(--accent-ink); }
	.free b { font-weight: 900; font-stretch: 104%; font-size: clamp(96px, 13vw, 190px); letter-spacing: -0.05em; line-height: 0.8; }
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
</style>
