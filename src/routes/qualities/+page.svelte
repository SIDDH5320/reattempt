<script lang="ts">
	import { resolve } from '$app/paths';
	import { academies, hero } from '#lib/config/academies.js';
	import { qualities } from '#lib/config/qualities.js';
	import { motto, mottos, quotes } from '#lib/config/quotes.js';
	import { site } from '#lib/config/site.js';
	import Button from '#lib/ui/Button.svelte';
	import Contours from '#lib/ui/Contours.svelte';
	import Falling from '#lib/ui/Falling.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Rise from '#lib/ui/Rise.svelte';
	import { rise } from '#lib/ui/seen.js';
	import Seo from '#lib/ui/Seo.svelte';
	import Wave from '#lib/ui/Wave.svelte';
	/** The first number of each group, so the count runs from 1 to 15. */
	const firsts = qualities.map((_, g) => qualities.slice(0, g).reduce((n, x) => n + x.list.length, 1));
	const parts = [['motto', 'The motto'], ['academies', 'NDA, IMA, OTA'], ['quotes', 'Quotes'], ['qualities', '15 qualities']];
</script>

{#snippet from(s: { name: string; url: string })}<a class="link inline-flex items-center min-h-11 text-note" href={s.url} rel="noopener">Source: {s.name}</a>{/snippet}
{#snippet photo(c: typeof hero.credit)}Photo: <a href={c.page} rel="noopener">{c.by}</a>, <a href={c.licenceUrl} rel="noopener license">{c.licence}</a>, edited{/snippet}

<Seo title="SSB motivation: Chetwode motto, NDA, IMA, OTA and the 15 OLQs | {site.name}" description="For the days you want to quit: the Chetwode motto, NDA, IMA and OTA, quotes with their sources, and the 15 Officer Like Qualities (OLQs) in plain English." path="/qualities/" />
<Header />
<main id="main" class="relative overflow-x-clip">
	<div class="top">
		<img src={hero.src} srcset="{hero.small} 900w, {hero.src} 1920w" sizes="(min-width: 900px) 100vw, 170vw" width="1920" height="1277" alt={hero.alt} fetchpriority="high" />
		<div class="wrap over">
			<h1 class="display">The sun is up. So are they.</h1>
			<p class="mt-4 text-lead max-w-[38ch]">For the days you want to quit. Read one thing here, then go and practise.</p>
			<nav aria-label="On this page">
				{#each parts as [id, name] (id)}<a href="#{id}">{name}</a>{/each}
			</nav>
			<p class="credit">{hero.where}. {@render photo(hero.credit)}</p>
		</div>
	</div>
	<Wave />

	<section id="motto" class="pale relative">
		<Falling />
		<Contours />
		<div class="wrap relative pt-14 pb-20 lg:pt-20 lg:pb-28">
			<h2 class="text-lead font-bold">The Chetwode motto</h2>
			<blockquote class="motto" cite={motto.source.url}>
				{#each motto.lines as l, i (l)}<p class="display" {@attach rise(i * 90)}>{l}</p>{/each}
			</blockquote>
			<p class="mt-10 font-extrabold text-lead">{motto.by}</p>
			<p class="max-w-[52ch]">{motto.when}</p>
			{@render from(motto.source)}
		</div>
	</section>
	<Wave to="theme" />

	<section id="academies" class="relative">
		<Falling />
		<div class="wrap relative pt-14 pb-20 lg:pt-20 lg:pb-28">
			<h2 class="display head text-big max-w-[12ch]"><Rise text="This is where it leads" /></h2>
			<ul class="places">
				{#each academies as a (a.short)}
					<li>
						<figure {@attach rise(0, 50)}>
							<img src={a.src} alt={a.alt} width="960" height="600" loading="lazy" />
							<figcaption class="credit">{@render photo(a.credit)}</figcaption>
						</figure>
						<div class="words">
							<h3 class="display text-big"><Rise text={a.short} /></h3>
							<p class="text-title font-extrabold leading-tight">{a.name}, {a.place}</p>
							<p class="mt-2 text-lead max-w-[36ch]">{a.about}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</section>
	<Wave />

	<section id="quotes" class="pale relative">
		<Falling />
		<div class="wrap relative pt-14 pb-20 lg:pt-20 lg:pb-28">
			<h2 class="display head max-w-[12ch]"><Rise text="Words worth keeping" /></h2>
			<p class="mt-6 text-lead max-w-[48ch]">Every quote here links to where we found it. Learn from them, but write your own lines in the test.</p>
			<ul class="quotes">
				{#each quotes as q (q.text)}
					<li {@attach rise(0)}>
						<blockquote cite={q.source.url} class={["display", { long: q.text.length > 90 }]}>“{q.text}”</blockquote>
						<div>
							<p class="font-extrabold text-lead leading-tight">{q.by}</p>
							<p class="mt-1">{q.when}</p>
							{#if q.note}<p class="mt-2 text-note">{q.note}</p>{/if}
							{@render from(q.source)}
						</div>
					</li>
				{/each}
			</ul>
			<h2 class="display sub mt-16 lg:mt-24">Two mottos, in English</h2>
			<ul class="mottos">
				{#each mottos as m (m.who)}
					<li><p class="font-bold">{m.who}</p><p class="display say">{m.text}</p>{@render from(m.source)}</li>
				{/each}
			</ul>
		</div>
	</section>
	<Wave to="theme" />

	<section id="qualities" class="relative">
		<Falling />
		<Contours />
		<div class="wrap relative pt-14 pb-16 lg:pt-20 lg:pb-20">
			<h2 class="display head text-big max-w-[12ch]"><Rise text="The 15 qualities" /></h2>
			<p class="mt-6 text-lead max-w-[52ch]">Officer Like Qualities (OLQs) are names for habits you already have in some amount, so there is nothing to memorise. Read one, then answer its question with something you really did.</p>
			{#each qualities as g, n (g.group)}
				<div class="group">
					<div class="side">
						<h3 class="display sub">{g.group}</h3>
						<p class="mt-3 text-text max-w-[30ch]">{g.about}</p>
					</div>
					<ol start={firsts[n]}>
						{#each g.list as q, i (q.name)}
							<li {@attach rise(0)}>
								<b class="num display" aria-hidden="true">{firsts[n] + i}</b>
								<div>
									<h4>{q.name}</h4>
									<p class="mt-2 text-text max-w-[50ch]">{q.means}</p>
									<p class="mt-2 text-text font-extrabold max-w-[50ch]">{q.ask}</p>
								</div>
							</li>
						{/each}
					</ol>
				</div>
			{/each}
			<p class="mt-12 max-w-[60ch]">The names and groups are the ones SSB books and aspirants commonly use. We did not find an official public list. The meanings are ours, for practice. This site does not measure or score these qualities.</p>
			<h2 class="display head text-big mt-16 lg:mt-24 max-w-[12ch]"><Rise text="Enough reading. Your turn." /></h2>
			<div class="mt-8"><Button href={resolve('drill/')} arrow>Start the free set</Button></div>
		</div>
	</section>
</main>
<Footer />

<style>
	section { scroll-margin-top: 0; }
	/* The photo fills the first screen. The dark shade under the words is the theme's own ink, so every theme can read them. */
	.top { position: relative; display: grid; align-items: end; min-height: calc(100svh - 52px); background: var(--ink); color: var(--paper); overflow: hidden; }
	/* On phones the photo sits above the words, so the sun and the people both stay in view. */
	.top img { position: absolute; inset: 0 0 auto; width: 100%; height: calc(100% - 370px); object-fit: cover; object-position: 92% 100%; }
	.top::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, var(--ink) 371px, transparent 420px); }
	.over { position: relative; z-index: 1; padding-block: 40px 66px; }
	/* Calm sizes on purpose: Siddh found this page too big (2027-01-02). */
	h1 { font-size: clamp(32px, 4.8vw, 68px); max-width: 12ch; }
	.head { font-size: clamp(27px, 3.4vw, 48px); }
	.sub { font-size: clamp(22px, 2.4vw, 34px); }
	nav { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 22px; }
	nav a { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; padding: 6px 16px; border-radius: 9px; background: var(--paper); color: var(--ink); font-weight: 800; font-size: 16px; line-height: 1.15; text-align: center; transition: transform 0.35s var(--pop); }
	nav a:active { transform: scale(0.95); }
	.credit { margin-top: 12px; font-size: 13px; line-height: 1.4; }
	.credit :global(a) { text-decoration: underline; text-underline-offset: 3px; }

	/* The country is the biggest line and you are the smallest. That is the whole motto. */
	.motto { display: grid; gap: 22px; margin-top: 18px; }
	.motto p { text-wrap: pretty; line-height: 1.02; }
	.motto p:nth-child(1) { font-size: clamp(27px, 4vw, 56px); }
	.motto p:nth-child(2) { font-size: clamp(20px, 2.5vw, 35px); max-width: 24ch; }
	.motto p:nth-child(3) { font-size: clamp(16px, 1.5vw, 21px); max-width: 34ch; line-height: 1.15; letter-spacing: -0.02em; }

	.places { display: grid; gap: 56px; margin-top: 40px; }
	.places img { width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 18px; background: var(--shade); }
	.places h3 { font-size: clamp(40px, 10vw, 64px); line-height: 0.9; margin-block: 14px 10px; }

	.group { display: grid; gap: 14px; margin-top: 64px; }
	.group li { display: grid; grid-template-columns: 52px 1fr; gap: 10px; padding-block: 24px; border-top: 2.5px solid color-mix(in srgb, currentColor 26%, transparent); }
	.num { font-size: 26px; color: var(--big); font-variant-numeric: tabular-nums; }
	h4 { font-weight: 900; font-size: clamp(19px, 1.7vw, 24px); letter-spacing: -0.03em; line-height: 1.05; }

	.quotes { margin-top: 44px; }
	.quotes li { display: grid; gap: 18px; padding-block: 34px; border-top: 2.5px solid var(--line); }
	.quotes blockquote { font-size: clamp(21px, 2.3vw, 32px); line-height: 1.04; text-wrap: pretty; }
	.quotes .long { font-size: clamp(18px, 1.8vw, 25px); line-height: 1.1; letter-spacing: -0.025em; }

	.mottos { display: grid; gap: 14px; margin-top: 28px; }
	.mottos li { padding: 22px; border-radius: 18px; background: var(--accent); color: var(--accent-ink); }
	.say { font-size: clamp(21px, 2.2vw, 31px); margin-block: 14px 10px; }

	@media (min-width: 640px) {
		.top { min-height: calc(100svh - 60px); }
		nav { display: flex; flex-wrap: wrap; }
	}
	@media (min-width: 900px) {
		.top img { height: 100%; }
		.top::after { background: linear-gradient(to top, var(--ink), transparent 22%), linear-gradient(to right, color-mix(in srgb, var(--ink) 82%, transparent) 12%, transparent 62%); }
		nav a { padding-inline: 24px; font-size: 17px; }
		.places { gap: 96px; margin-top: 64px; }
		.places li { display: grid; grid-template-columns: 1.7fr 1fr; gap: 48px; align-items: end; }
		.places li:nth-child(even) { grid-template-columns: 1fr 1.7fr; }
		.places li:nth-child(even) figure { order: 2; }
		.words { padding-bottom: 30px; }
		.places h3 { font-size: clamp(56px, 6vw, 84px); }
		.group { grid-template-columns: 1fr 1.5fr; gap: 64px; margin-top: 96px; }
		.side { position: sticky; top: 90px; align-self: start; }
		.group li { grid-template-columns: 76px 1fr; padding-block: 24px; }
		.num { font-size: 40px; }
		.quotes li { grid-template-columns: 1.9fr 1fr; gap: 64px; padding-block: 34px; }
		.mottos { grid-template-columns: 1fr 1fr; gap: 18px; }
		.mottos li { padding: 32px; }
	}
</style>
