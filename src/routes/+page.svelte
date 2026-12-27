<script lang="ts">
	import { resolve } from '$app/paths';
	import { labels } from '#lib/config/labels.js';
	import { freeLine, plans, priceOf } from '#lib/config/plans.js';
	import { site } from '#lib/config/site.js';
	import { tests } from '#lib/config/tests.js';
	import { trial } from '#lib/config/trial.js';
	import Button from '#lib/ui/Button.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import LiquidClock from '#lib/ui/LiquidClock.svelte';
	import Paper from '#lib/ui/Paper.svelte';
	import Seo from '#lib/ui/Seo.svelte';
	import Vehicle from '#lib/ui/Vehicle.svelte';
	import Wave from '#lib/ui/Wave.svelte';

	let picked = $state(0);
	const label = $derived(labels[picked]);
	const letters = site.nameLines.map((l) => [...l]);

	const questions = [
		['Is this official?', 'No. This is an independent practice tool. It is not linked to the SSB, the Armed Forces or any government body.'],
		['Will you tell me my marks or my chances?', 'No. Only the board decides that, so we do not pretend to know. Here you learn to spot your own mistakes.'],
		['Who made this?', 'A fellow aspirant with 10 SSB attempts and 7 conferences. Not a guide, an officer or a psychologist.'],
		['What happens to what I write?', 'Right now, nothing. Your answer stays on your screen and is gone when you leave the page. It is not saved or sent.'],
		['When do the full tests open?', `There is no date yet. We will post it on Instagram, ${site.instagramName}. Until then you can try single words, free.`],
		['What will be free?', `One small set: ${freeLine}. You mark every answer and write the weak ones again. Today, only single words are ready.`]
	];
</script>

<Seo title="{site.name}: SSB psychology test practice on a real clock" path="/" />

<div class="hero">
	<Header home />
	<main id="main">
		<h1>
			<span class="sr-only">{site.name}: {site.tagline}</span>
			<span class="name" aria-hidden="true">{#each letters as line, l (l)}<span class="row r{l}">{#each line as c, i (i)}<i style="--i:{l * letters[0].length + i}">{c}</i>{/each}</span>{/each}</span>
		</h1>
		<div class="ride"><div class="arrive"><Vehicle /></div></div>
		<div class="card"><Paper word="7. Delay" note="You marked this" line="We should never delay our work." mark="should" stamp="Gyaan" animate /></div>
		<p class="say a"><span>ONE</span><span>WORD</span></p>
		<p class="say b"><span>{trial.secondsPerWord}</span><span>SEC</span></p>
		<div class="cta">
			<p class="lead">Sit the clock. Mark your own paper. Write it again.</p>
			<Button href={resolve('try/')} arrow>Try one word</Button>
			<p class="small">Free. No login needed.<span><br />Not linked to the SSB or the Armed Forces.</span></p>
		</div>
		<p class="free">{site.disclaimer}</p>
	</main>
</div>
<Wave />

<section class="pale">
	<div class="wrap pt-12 pb-20 lg:pt-20 lg:pb-28">
		<h2 class="display display-xl max-w-[12ch]">You are the examiner here</h2>
		<ol class="steps">
			<li>
				<div class="show"><LiquidClock left={9} total={15} size={150} /></div>
				<h3>Sit the clock</h3>
				<p>One word, {trial.secondsPerWord} seconds, no pause button. When time is up, the writing stops, even if your sentence has not.</p>
			</li>
			<li>
				<div class="show"><Paper word="Rain" line="Rain is water falling from clouds." mark="is water" stamp="Dictionary" /></div>
				<h3>Mark your own paper</h3>
				<p>Read your answers with the clock off. Tick what went wrong, or keep the answer.</p>
			</li>
			<li>
				<div class="show"><Paper word="Rain" note="Second try" line="Your line goes here" /></div>
				<h3>Write it again</h3>
				<p>We never hand you a ready-made answer. Then everyone would write the same one, including you.</p>
			</li>
		</ol>
	</div>
</section>

<section class="mistakes">
	<div class="wrap py-20 lg:py-28 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:items-center">
		<div>
			<h2 class="text-[19px] font-bold mb-4">Every mistake has a name. Tap one.</h2>
			<div class="names" role="group" aria-label="Mistakes">
				{#each labels as l, i (l.id)}
					<button type="button" class={["display", { on: i === picked }]} aria-pressed={i === picked} onclick={() => (picked = i)}>{l.name}</button>
				{/each}
			</div>
		</div>
		<div aria-live="polite">
			{#key label.id}
				<div class="swap">
					<Paper word={label.word} line={label.line} mark={label.mark} stamp={label.name} />
					<p class="mt-7 text-[18px]"><b class="block text-[23px] leading-tight font-extrabold mb-1">{label.issue}</b>{label.joke} <b class="font-bold">{label.fix}</b></p>
				</div>
			{/key}
		</div>
	</div>
</section>
<Wave />

<section class="pale">
	<div class="wrap pt-12 pb-20 lg:pt-20 lg:pb-28">
		<div class="flex flex-wrap items-end justify-between gap-6">
			<h2 class="display display-xl max-w-[11ch]">Psychology, plan, talk, interview</h2>
			<a class="link text-[18px]" href={resolve('tests/')}>See how each test runs</a>
		</div>
		<ul class="mt-12 border-t-2 border-ink">
			{#each tests as t (t.name)}
				<li class="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-x-8 gap-y-1 py-4 lg:py-5 border-b-2 border-line sm:items-baseline">
					<b class="font-black text-[27px] lg:text-[34px] leading-none tracking-[-0.03em]">{t.name}</b>
					<span>{t.time}</span>
				</li>
			{/each}
		</ul>
		<p class="mt-6 font-bold">These are being prepared. One word is ready now.</p>
	</div>
</section>

<section class="wrap py-20 lg:py-28 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:items-center">
	<div>
		<h2 class="display display-xl text-big">When is your SSB?</h2>
		<p class="mt-6 text-[19px] max-w-[34ch]">Pay once, for the days you need. No renewal. Plans are not open yet, so there is nothing to pay today.</p>
		<div class="mt-8"><Button href={resolve('plans/')} kind="line">Compare all four</Button></div>
	</div>
	<ul class="grid gap-3">
		{#each plans as p (p.code)}
			<li class={["plan", { pick: p.pick }]}>
				<span><b>{p.when}</b>{p.name}, {p.days ? `${p.days} days` : freeLine}</span>
				<strong>{priceOf(p)}</strong>
			</li>
		{/each}
	</ul>
</section>
<Wave />

<section class="pale">
	<div class="wrap pt-12 pb-20 lg:pt-20 lg:pb-28 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
		<h2 class="display display-l">Fair questions</h2>
		<div class="border-t-2 border-ink">
			{#each questions as [q, a] (q)}
				<details class="border-b-2 border-line">
					<summary class="flex justify-between items-center gap-6 py-4 min-h-14 font-extrabold text-[19px] leading-tight cursor-pointer list-none [&::-webkit-details-marker]:hidden">{q}<i aria-hidden="true"></i></summary>
					<p class="pb-6 max-w-[58ch]">{a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<section class="wrap pt-20 pb-6 lg:pt-28">
	<h2 class="display display-xl text-big">Your word is waiting</h2>
	<div class="mt-8"><Button href={resolve('try/')} arrow>Try one word</Button></div>
</section>
<Footer />

<style>
	/* ---- First screen ---- */
	.hero { position: relative; overflow: hidden; height: 862px; }
	.name { color: var(--big); font-weight: 900; font-stretch: 104%; letter-spacing: -0.035em; white-space: nowrap; display: block; }
	.row { display: block; overflow: hidden; }
	.row i { font-style: normal; display: inline-block; animation: rise 0.65s calc(0.05s + var(--i) * 0.05s) both var(--pop); }
	.r0 { font-size: 38.6vw; line-height: 0.75; padding: 0.02em 0 0.01em 0.045em; margin-top: 6px; }
	.r1 { font-size: 17.7vw; line-height: 0.79; padding-left: 0.07em; margin-top: 10px; }
	.ride { position: absolute; left: 50%; top: 172px; width: 880px; height: 880px; margin-left: -440px; transform: scale(0.534); transform-origin: 50% 0; pointer-events: none; }
	.arrive { animation: arrive 0.9s 0.45s both var(--ease); }
	.card { position: absolute; right: 16px; top: 474px; width: min(284px, 78vw); animation: card 0.6s 1.2s both var(--pop); }
	.card :global(p) { font-size: 17.5px; white-space: nowrap; }
	.card :global(.paper) { padding: 10px 14px 46px; }
	.card :global(.top) { font-size: 12.5px; }
	.card :global(.stamp) { font-size: 20px; right: 10px; bottom: 9px; padding: 6px 9px 4px; }
	.say { position: absolute; top: 592px; font-weight: 900; font-stretch: 118%; font-size: min(13.5vw, 58px); line-height: 0.9; letter-spacing: -0.035em; color: var(--head); }
	.say span { display: block; }
	.a { left: 16px; } .b { right: 18px; text-align: right; }
	.a span { animation: left 0.55s 0.9s both var(--pop); } .b span { animation: right 0.55s 0.9s both var(--pop); }
	.say span + span { animation-delay: 1s; }
	.cta { position: absolute; left: 18px; right: 18px; top: 708px; text-align: center; animation: fade 0.5s 0.8s both; }
	.cta :global(.btn) { width: 100%; }
	.lead { display: none; }
	.small { font-size: 13px; line-height: 1.4; margin-top: 8px; }
	.free { display: none; }
	@keyframes rise { from { transform: translateY(112%); } }
	@keyframes arrive { from { transform: translate(45%, -45%) scale(0.5); opacity: 0; } 40% { opacity: 1; } }
	@keyframes card { from { transform: translateX(120%); } }
	@keyframes left { from { transform: translateX(-130%); } }
	@keyframes right { from { transform: translateX(130%); } }
	@keyframes fade { from { opacity: 0; transform: translateY(20px); } }

	/* Short phones, and phones inside the Instagram browser: the button must stay on the first screen. */
	@media (max-width: 699px) and (max-height: 800px) {
		.hero { height: max(600px, 100svh); }
		.name { display: flex; justify-content: center; margin-top: 4px; }
		.name .row { font-size: 13.35vw; line-height: 0.79; padding: 0; margin: 0; }
		.ride { top: 82px; transform: scale(0.43); }
		.card, .say { top: auto; }
		.card { bottom: 266px; }
		.say { bottom: 158px; }
		.cta { top: auto; bottom: 48px; }
	}
	@media (max-width: 699px) and (max-height: 680px) { .ride { top: 66px; transform: scale(0.37); } }
	@media (min-width: 700px) {
		.hero { height: 1000px; }
		.name { display: flex; justify-content: center; margin-top: 10px; }
		.row { font-size: 13.35vw; line-height: 0.76; padding: 0; margin: 0; }
		.r0 { padding-left: 0.01em; }
		.ride { top: 100px; transform: scale(0.85); }
		.card { right: var(--gut); top: 520px; width: 330px; }
		.card :global(p) { font-size: 21px; }
		.say { top: auto; bottom: 200px; font-size: 84px; }
		.cta { top: auto; bottom: 74px; max-width: 420px; margin-inline: auto; }
	}
	@media (min-width: 1000px) {
		.hero { height: max(660px, min(62.5vw, 100svh)); }
		.ride { top: 96px; transform: scale(1); }
		.card { top: 41.3%; width: min(372px, 27vw); }
		.card :global(p) { font-size: min(23px, 1.62vw); }
		.card :global(.paper) { padding: 16px 20px 62px; }
		.card :global(.stamp) { font-size: 25px; right: 18px; bottom: 14px; }
		.say { font-size: min(8.9vw, 15.5svh, 150px); line-height: 0.86; bottom: 74px; }
		.a { left: 36px; } .b { right: 40px; }
		.cta { left: 40px; right: auto; bottom: auto; top: 41.3%; margin: 0; width: 24vw; max-width: 340px; text-align: left; }
		.cta :global(.btn) { width: auto; margin-top: 20px; }
		.lead { display: block; font-size: 20px; line-height: 1.38; }
		.small { margin-top: 12px; font-size: 15px; }
		.small span { display: none; }
		.free { display: block; position: absolute; right: 40px; bottom: 52px; font-size: 14px; animation: fade 0.5s 1.3s both; }
	}
	@media (min-width: 1000px) and (max-height: 820px) {
		.ride { transform: scale(0.8); }
		.name .row { font-size: min(13.35vw, 25svh); }
		.card, .cta { top: 35%; }
		.say { font-size: min(8.9vw, 14svh); }
	}
	@media (min-width: 1000px) and (max-width: 1240px) { .ride { transform: scale(0.62); } }
	@media (min-width: 1700px) and (min-height: 960px) { .ride { transform: scale(1.18); } }

	/* ---- Below ---- */
	.steps { display: grid; gap: 52px 40px; margin-top: 52px; }
	.steps h3 { font-weight: 900; font-size: 28px; letter-spacing: -0.03em; line-height: 1.1; margin: 24px 0 6px; }
	.show { min-height: 158px; display: flex; flex-direction: column; justify-content: center; align-items: stretch; }
	.show :global(svg[role='img']) { align-self: flex-start; }
	@media (min-width: 900px) { .steps { grid-template-columns: 0.8fr 1fr 1fr; margin-top: 72px; } }

	.names { display: flex; flex-direction: column; align-items: flex-start; }
	.names button { font-size: clamp(46px, 7.2vw, 104px); line-height: 1.02; white-space: nowrap; opacity: 0.72; transition: opacity 0.25s, transform 0.45s var(--pop); text-align: left; }
	.names button:hover { opacity: 1; }
	.names .on, .names .on:hover { opacity: 1; color: var(--big); transform: translateX(10px); }
	.swap { animation: fade 0.45s var(--ease); }

	.plan { display: flex; justify-content: space-between; align-items: center; gap: 16px; border: 2.5px solid currentColor; border-radius: 13px; padding: 15px 20px; }
	.plan b { display: block; font-weight: 850; font-size: 20px; line-height: 1.2; }
	.plan strong { font-weight: 900; font-size: 30px; letter-spacing: -0.03em; }
	.pick { background: var(--sheet); color: var(--ink); border-color: var(--sheet); padding-block: 24px; box-shadow: 0 22px 34px -14px var(--shade); }
	.pick strong { font-size: 44px; }

	summary i { width: 16px; height: 16px; flex: none; background: linear-gradient(currentColor 0 0) center / 100% 3px no-repeat, linear-gradient(currentColor 0 0) center / 3px 100% no-repeat; transition: transform 0.3s var(--ease); }
	details[open] summary i { transform: rotate(45deg); }
</style>
