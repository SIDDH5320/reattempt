<script lang="ts">
	import { resolve } from '$app/paths';
	import { labels } from '#lib/config/labels.js';
	import { freeLine, plans, priceOf } from '#lib/config/plans.js';
	import { site } from '#lib/config/site.js';
	import { trial } from '#lib/config/trial.js';
	import { pay } from '#lib/config/why.js';
	import { clockMinutes, freeTries, openNames as open } from '#lib/config/drill.js';
	import Button from '#lib/ui/Button.svelte';
	import Contours from '#lib/ui/Contours.svelte';
	import Desk from '#lib/ui/Desk.svelte';
	import Folders from '#lib/ui/Folders.svelte';
	import Falling from '#lib/ui/Falling.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import LiquidClock from '#lib/ui/LiquidClock.svelte';
	import Paper from '#lib/ui/Paper.svelte';
	import Quick from '#lib/ui/Quick.svelte';
	import Rise from '#lib/ui/Rise.svelte';
	import Seo from '#lib/ui/Seo.svelte';
	import { rise, seen } from '#lib/ui/seen.js';
	import Vehicle from '#lib/ui/Vehicle.svelte';
	import VehicleStage from '#lib/ui/VehicleStage.svelte';
	import Wave from '#lib/ui/Wave.svelte';
	import Why from '#lib/ui/Why.svelte';

	const steps = [
		['Sit the clock', `One word, ${trial.secondsPerWord} seconds. You can pause here, but the real SSB will not wait. When time is up, the writing stops, even if your sentence has not.`],
		['Mark your own paper', 'Read your answers with the clock off. Name what went wrong, or keep the answer.'],
		['Write it again', 'We never hand you a ready-made answer. Then everyone would write the same one, including you.']
	];
	/** The step in the middle of the screen. The desk beside it follows. */
	let step = $state(0);
	const follow = (i: number) => (el: Element) => {
		const watch = new IntersectionObserver(([e]) => e.isIntersecting && (step = i), { rootMargin: '-50% 0px -50% 0px' });
		watch.observe(el);
		return () => watch.disconnect();
	};

	let picked = $state(0);
	/** The stamp falls when the section is first seen, and on every tap. */
	let stamping = $state(false);
	const label = $derived(labels[picked]);
	const letters = site.nameLines.map((l) => [...l]);

	const questions = [
		['Is this official?', 'No. This is an independent practice tool. It is not linked to the SSB, the Armed Forces or any government body.'],
		['Will you tell me my marks or my chances?', 'No. Only the board decides that, so we do not pretend to know. Here you learn to spot your own mistakes.'],
		['Who made this?', 'A fellow aspirant with 10 SSB attempts and 7 conferences. Not a guide, an officer or a psychologist.'],
		['What happens to what I write?', 'Right now, nothing. Your answer stays on your screen and is gone when you leave the page. It is not saved or sent. Only My Prep keeps what you write there, and only in your own browser.'],
		['When do the full tests open?', `There is no date yet. We will post it on Instagram, ${site.instagramName}. Until then the free set is open: ${open}.`],
		['What will be free?', `One small set: ${freeLine}. You mark every answer and write the weak ones again. You get ${freeTries} tries at each test. Today, ${open} are open.`]
	];
</script>

<Seo title="{site.name}: SSB psychology test practice on a real clock" path="/" />

<div class="hero">
	<Falling />
	<Header home />
	<main id="main">
		<h1>
			<span class="sr-only">{site.name}: {site.tagline}</span>
			<span class="name" aria-hidden="true">{#each letters as line, l (l)}<span class="row r{l}">{#each line as c, i (i)}<i style="--i:{l * letters[0].length + i}">{c}</i>{/each}</span>{/each}</span>
		</h1>
		<VehicleStage />
		<div class="card"><Paper word="7. Delay" note="You marked this" line="We should never delay our work." mark="should" stamp="Gyaan" animate /></div>
		<p class="say a"><span>ONE</span><span>WORD</span></p>
		<p class="say b"><span>{trial.secondsPerWord}</span><span>SEC</span></p>
		<div class="cta">
			<p class="lead"><b>Practise SSB psychology tests.</b> Answer on a real clock, find your own mistakes, write it again.</p>
			<Button href={resolve('try/')} arrow>Try one word</Button>
			<p class="small">Free. No login needed.<span><br />Not linked to the SSB or the Armed Forces.</span></p>
		</div>
		<p class="free">{site.disclaimer}</p>
	</main>
</div>
<Wave />

<section class="pale relative">
	<Falling />
	<div class="wrap relative pt-10 pb-2 lg:pt-16 lg:pb-6">
		<h2 class="display display-l"><Rise text="Pick a test. Start now." /></h2>
		<p class="mt-3 text-text">Free, and no login needed.</p>
		<Quick />
	</div>
</section>

<section class="pale relative">
	<Falling />
	<div class="wrap relative pt-12 pb-10 lg:pt-20 lg:pb-16 grid lg:grid-cols-[1fr_1.2fr] lg:grid-rows-[auto_1fr] lg:gap-x-16">
		<div>
			<h2 class="display display-xl max-w-[11ch]"><Rise text="Words are free everywhere. Why here?" /></h2>
			<p class="mt-5 text-lead max-w-[44ch] text-pretty">Free word lists and timers are easy to find, and they are useful. This site is for the part after the clock stops: finding what went wrong, and fixing it.</p>
		</div>
		<div class="lg:col-start-2 lg:row-start-1 lg:row-span-2"><Why /></div>
		<div class="mt-10">
			<h3 class="text-title font-extrabold leading-tight">{pay.question}</h3>
			<p class="mt-2 text-text max-w-[52ch] text-pretty">{pay.answer} {pay.now}</p>
			<div class="mt-6"><Button href={resolve('drill/')} arrow>Take the free set</Button></div>
		</div>
	</div>
</section>

<section class="pale story">
	<Falling />
	<Contours />
	<div class="wrap relative pt-10 pb-4 lg:pt-20 lg:pb-10">
		<h2 class="display display-xl max-w-[12ch]"><Rise text="You are the examiner here" /></h2>
		<div class="tour">
			<ol>
				{#each steps as [title, text], i (title)}
					<li class={{ now: i === step }} {@attach follow(i)}>
						<b class="num display" aria-hidden="true">{i + 1}</b>
						<h3 class="display">{title}</h3>
						<p>{text}</p>
						<div class="own"><Desk step={i} /></div>
					</li>
				{/each}
			</ol>
			<div class="fixed-desk" aria-hidden="true"><Desk {step} /></div>
		</div>
	</div>
</section>
<Wave to="theme" />

<section class="mistakes relative overflow-x-clip">
	<Falling />
	<Contours />
	<div class="wrap relative py-14 lg:py-28 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:items-center">
		<div>
			<h2 class="text-lead font-bold mb-4">Every mistake has a name. Tap one.</h2>
			<div class="names" role="group" aria-label="Mistakes">
				{#each labels as l, i (l.id)}
					<button type="button" class={["display", { on: i === picked }]} aria-pressed={i === picked} onclick={() => ((picked = i), (stamping = true))}><Rise text={l.name} /></button>
				{/each}
			</div>
		</div>
		<div aria-live="polite" {@attach seen(() => (stamping = true), 0.5)}>
			{#key `${label.id}${stamping}`}
				<div class="swap">
					<Paper word={label.word} line={label.line} mark={label.mark} stamp={label.name} slam={stamping} />
					<p class="mt-7 text-text"><b class="block text-title leading-tight font-extrabold mb-1">{label.issue}</b>{label.joke} <b class="font-bold">{label.fix}</b></p>
				</div>
			{/key}
		</div>
	</div>
</section>
<Wave />

<section class="pale relative">
	<Falling />
	<div class="wrap relative pt-10 pb-14 lg:pt-20 lg:pb-28">
		<div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
			<h2 class="display display-xl max-w-[11ch]"><Rise text="Open a folder, see what you get" /></h2>
			<a class="link inline-flex min-h-11 items-center text-text" href={resolve('tests/')}>See how each test runs</a>
		</div>
		<Folders />
		<div class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
			<Button href={resolve('drill/')} arrow>Take the free set</Button>
			<p class="font-bold">{open}, about {clockMinutes} minutes. The rest are being prepared.</p>
		</div>
	</div>
</section>
<Wave to="theme" />

<section class="when relative overflow-x-clip">
	<Falling />
	<div class="cross"><Vehicle /></div>
	<div class="wrap relative py-14 lg:py-32 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:items-start">
		<div>
			<h2 class="display display-xl text-big"><Rise text="When is your SSB?" /></h2>
			<p class="mt-6 text-lead max-w-[34ch]">Pay once, for the days you need. No renewal. Plans are not open yet, so there is nothing to pay today.</p>
			<div class="mt-8"><Button href={resolve('plans/')} kind="line">Compare all four</Button></div>
		</div>
		<ul class="grid gap-3 lg:mt-[380px]">
			{#each plans as p, i (p.code)}
				<li {@attach rise(i * 80)}>
					<a class={["plan", { pick: p.pick }]} href={resolve(`plans/#${p.code}`)}>
						<span><b>{p.when}</b>{p.name}, {p.days ? `${p.days} days` : freeLine}</span>
						<strong>{priceOf(p)}</strong>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>
<Wave />

<section class="pale relative">
	<Falling />
	<Contours />
	<div class="wrap relative pt-10 pb-14 lg:pt-20 lg:pb-28 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
		<div class="self-start lg:sticky lg:top-16">
			<h2 class="display display-xl"><Rise text="Fair questions" /></h2>
			<a class="link mt-5 inline-flex min-h-11 items-center text-text" href={resolve('qualities/')}>Read the 15 officer qualities and the Chetwode motto</a>
		</div>
		<div class="border-t-2 border-ink">
			{#each questions as [q, a], i (q)}
				<details class="border-b-2 border-line" {@attach rise(i * 50, 18)}>
					<summary class="flex justify-between items-center gap-6 py-4 min-h-14 font-extrabold text-lead leading-tight cursor-pointer list-none [&::-webkit-details-marker]:hidden">{q}<i aria-hidden="true"></i></summary>
					<p class="pb-6 max-w-[58ch]">{a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>
<Wave to="theme" />

<section class="last relative overflow-x-clip">
	<Falling />
	<Contours />
	<div class="wrap relative pt-14 pb-10 lg:pt-32 lg:pb-16 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center">
		<div>
			<h2 class="display giant text-big"><Rise text="Your word is waiting" /></h2>
			<div class="mt-10 flex flex-wrap gap-3"><Button href={resolve('try/')} arrow>Try one word</Button><Button href={resolve('drill/')} kind="line">Take the free set</Button></div>
		</div>
		<div class="blank" aria-hidden="true" {@attach rise(150, 60)}>
			<div class="dial"><LiquidClock left={trial.secondsPerWord} total={trial.secondsPerWord} size={132} /></div>
			<Paper word="Your word" note="{trial.secondsPerWord} seconds" line={'\u00a0'} /><i></i>
		</div>
	</div>
</section>
<Footer />

<style>
	/* ---- First screen ---- */
	.hero { position: relative; overflow: hidden; }
	.name { position: relative; color: var(--big); font-weight: 900; font-stretch: 112%; letter-spacing: -0.035em; white-space: nowrap; display: block; }
	.row { display: block; overflow: hidden; }
	.row i { font-style: normal; display: inline-block; animation: rise 0.65s calc(0.05s + var(--i) * 0.05s) both var(--pop); }
	.card { position: absolute; right: 16px; bottom: 236px; width: min(284px, 78vw); animation: card 0.6s 1.2s both var(--pop); }
	.card :global(p) { font-size: 16.5px; white-space: nowrap; }
	.card :global(.paper) { padding: 10px 14px 46px; }
	.card :global(.top) { font-size: 12.5px; }
	.card :global(.stamp) { font-size: 20px; right: 10px; bottom: 9px; padding: 6px 9px 4px; }
	/* Phones use this space to say what the site is. */
	@media (max-width: 699px) { .say { display: none; } }
	.say { position: absolute; font-weight: 900; font-stretch: 118%; font-size: min(13.5vw, 58px); line-height: 0.9; letter-spacing: -0.035em; color: var(--head); }
	.say span { display: block; }
	.a { left: 16px; } .b { right: 18px; text-align: right; }
	.a span { animation: left 0.55s 0.9s both var(--pop); } .b span { animation: right 0.55s 0.9s both var(--pop); }
	.say span + span { animation-delay: 1s; }
	.cta { position: absolute; left: 18px; right: 18px; bottom: 48px; text-align: center; animation: fade 0.5s 0.8s both; }
	.cta :global(.btn) { width: 100%; }
	.lead { font-size: 16px; line-height: 1.3; margin-bottom: 14px; text-align: left; }
	.lead b { display: block; font-weight: 900; font-size: 19px; line-height: 1.12; letter-spacing: -0.02em; margin-bottom: 3px; }
	.small { font-size: 13px; line-height: 1.4; margin-top: 8px; }
	.free { display: none; }
	@keyframes rise { from { transform: translateY(112%); } }
	@keyframes card { from { transform: translateX(120%); } }
	@keyframes left { from { transform: translateX(-130%); } }
	@keyframes right { from { transform: translateX(130%); } }
	@keyframes fade { from { opacity: 0; transform: translateY(20px); } }

	/* Phones, also inside the Instagram browser: the name is one line and the button stays on the first screen. */
	@media (max-width: 699px) {
		.hero { height: clamp(600px, 100svh, 800px); }
		.name { display: flex; justify-content: center; margin-top: 4px; }
		.name .row { font-size: 15vw; line-height: 0.79; }
	}
	@media (min-width: 700px) {
		.hero { height: 1000px; }
		.name { display: flex; justify-content: center; margin-top: 10px; }
		.row { font-size: 15vw; line-height: 0.76; padding: 0; margin: 0; }
		.r0 { padding-left: 0.01em; }
		.card { right: var(--edge); top: 450px; bottom: auto; width: 330px; }
		.card :global(p) { font-size: 21px; }
		.say { top: auto; bottom: 300px; font-size: 64px; }
		.cta { bottom: 74px; max-width: 420px; margin-inline: auto; }
		.lead { font-size: 19px; } .lead b { font-size: 22px; }
	}
	@media (min-width: 1000px) {
		.hero { height: max(660px, min(62.5vw, 100svh)); }
		/* The mouse moves each layer by a different amount (see VehicleStage). */
		.name, .card { translate: calc(var(--x, 0) * var(--far)) calc(var(--y, 0) * var(--far)); transition: translate 0.7s var(--ease); }
		.name { --far: 7px; } .card { --far: -9px; }
		.card { top: 41.3%; width: min(372px, 27vw); }
		.card :global(p) { font-size: min(23px, 1.62vw); }
		.card :global(.paper) { padding: 16px 20px 62px; }
		.card :global(.stamp) { font-size: 25px; right: 18px; bottom: 14px; }
		.say { font-size: min(8.9vw, 15.5svh, 150px); line-height: 0.86; bottom: 74px; }
		.a { left: calc(var(--edge) - 4px); } .b { right: var(--edge); }
		.cta { left: var(--edge); right: auto; bottom: auto; top: 41.3%; margin: 0; width: 24vw; max-width: 340px; text-align: left; }
		.cta :global(.btn) { width: auto; margin-top: 20px; }
		.lead { font-size: 20px; line-height: 1.38; margin: 0; }
		.small { margin-top: 12px; font-size: 15px; }
		.small span { display: none; }
		.free { display: block; position: absolute; right: var(--edge); bottom: 52px; font-size: 14px; animation: fade 0.5s 1.3s both; }
	}
	@media (min-width: 1000px) and (max-height: 820px) {
		.name .row { font-size: min(15vw, 28svh); }
		.card, .cta { top: 35%; }
		.lead { font-size: 18px; line-height: 1.3; }
		.cta :global(.btn) { margin-top: 14px; min-height: 54px; }
		.small { margin-top: 6px; }
		.say { font-size: min(8.9vw, 14svh); }
	}

	/* ---- Below ---- */
	.story { position: relative; }
	.tour { margin-top: 30px; }
	.tour li { position: relative; padding-bottom: 34px; }
	.tour h3 { font-size: clamp(28px, 8vw, 84px); line-height: 0.95; margin: 0 0 12px; }
	.own { margin-top: 24px; }
	.tour p { max-width: 36ch; font-size: 18px; }
	.num { display: grid; place-items: center; width: 40px; height: 40px; border: 3px solid var(--ink); border-radius: 50%; font-size: 20px; }
	.fixed-desk { display: none; }
	/* Phones: the number sits beside the title, then the words, then the picture of it. */
	@media (max-width: 999px) {
		.tour li { display: grid; grid-template-columns: auto 1fr; column-gap: 12px; align-items: center; }
		.tour h3 { margin: 0; }
		.tour li > :is(p, .own) { grid-column: 1 / -1; }
		.tour p { margin-top: 12px; }
	}
	@media (min-width: 1000px) {
		.tour { display: grid; grid-template-columns: 1.1fr 1fr; gap: 72px; margin-top: 0; }
		.own { display: none; }
		.fixed-desk { display: flex; flex-direction: column; justify-content: center; position: sticky; top: 0; height: 100svh; }
		.tour li { min-height: 78svh; display: flex; flex-direction: column; justify-content: center; padding: 0 0 0 92px; transition: opacity 0.4s; }
		.tour li:not(.now) { opacity: 0.6; }
		.tour ol { padding-block: 6svh; }
		.tour p { font-size: 21px; }
		.num { position: absolute; left: 0; top: 50%; width: 56px; height: 56px; margin-top: -28px; border-width: 4px; font-size: 26px; background: var(--paper); z-index: 1; transition: background 0.3s, color 0.3s; }
		.now .num { background: var(--ink); color: var(--paper); }
		/* The route between the steps. It draws itself with the scroll. */
		.tour li:not(:last-child)::after { content: ''; position: absolute; left: 26px; top: calc(50% + 40px); height: calc(100% - 80px); width: 4px; background: repeating-linear-gradient(var(--ink) 0 12px, transparent 12px 20px); }
	}
	@media (min-width: 1000px) and (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.tour li:not(:last-child)::after { animation: route linear both; animation-timeline: view(); animation-range: cover 20% cover 62%; }
		}
	}
	@keyframes route { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }

	.names { display: flex; flex-direction: column; align-items: flex-start; }
	.names button { font-size: clamp(34px, 7.2vw, 104px); line-height: 1.02; white-space: nowrap; opacity: 0.72; transition: opacity 0.25s, transform 0.45s var(--pop); text-align: left; min-height: 44px; }
	.names button:hover { opacity: 1; }
	.names .on, .names .on:hover { opacity: 1; color: var(--big); transform: translateX(10px); }
	.swap { animation: fade 0.45s var(--ease); }

	/* The vehicle comes back and crosses behind the plans as the page scrolls. */
	.when { min-height: 700px; }
	.cross { position: absolute; left: 50%; top: -70px; width: 880px; height: 880px; margin-left: -440px; transform: scale(0.5); transform-origin: 50% 0; pointer-events: none; }
	.when .wrap { padding-top: 300px; }
	@media (min-width: 1000px) { .cross { left: auto; right: 0; top: -40px; margin: 0; transform: scale(0.62); transform-origin: 100% 0; } .when .wrap { padding-top: 130px; } }
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.when { view-timeline: --when; }
			.cross { animation: cross linear both; animation-timeline: --when; animation-range: cover 5% cover 75%; }
		}
	}
	/* Each vehicle moves the way its nose points (--go in app.css). */
	@keyframes cross { from { translate: var(--go); scale: 0.82; } to { translate: 0 0; scale: 1; } }

	.giant { font-size: clamp(42px, 11.5vw, 178px); line-height: 0.88; }
	.blank { position: relative; }
	.blank .dial { margin-bottom: 22px; --accent: var(--card); --accent-ink: var(--card-tx); --ink: var(--tx); }
	.blank :global(.paper) { padding-bottom: 64px; }
	.blank i { position: absolute; left: 21px; bottom: 66px; width: 3px; height: 30px; background: var(--mark); animation: blink 1.1s steps(2, jump-none) 8; }
	@keyframes blink { to { opacity: 0; } }

	.plan { transition: transform 0.35s var(--pop); display: flex; justify-content: space-between; align-items: center; gap: 16px; border: 2.5px solid currentColor; border-radius: 13px; padding: 15px 20px; }
	.plan b { display: block; font-weight: 850; font-size: 20px; line-height: 1.2; }
	.plan strong { font-weight: 900; font-size: 30px; letter-spacing: -0.03em; }
	.plan:hover { transform: translateX(-8px); }
	.plan:not(.pick) { background: var(--bg); }
	.pick { background: var(--sheet); color: var(--ink); border-color: var(--sheet); padding-block: 24px; box-shadow: 0 22px 34px -14px var(--shade); }
	.pick strong { font-size: 44px; }

	summary i { width: 16px; height: 16px; flex: none; background: linear-gradient(currentColor 0 0) center / 100% 3px no-repeat, linear-gradient(currentColor 0 0) center / 3px 100% no-repeat; transition: transform 0.3s var(--ease); }
	details[open] summary i { transform: rotate(45deg); }
	/* Phones: smaller type. */
	@media (max-width: 699px) {
		.tour p { font-size: var(--fs-text); }
		.plan { padding: 13px 16px; }
		.plan b { font-size: 17px; }
		.plan strong { font-size: 23px; }
		.pick { padding-block: 18px; }
		.pick strong { font-size: 32px; }
	}
</style>
