<script lang="ts">
	import { resolve } from '$app/paths';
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
	import Vehicle from '#lib/ui/Vehicle.svelte';
	import Wave from '#lib/ui/Wave.svelte';
	/** The first number of each group, so the count runs from 1 to 15. */
	const firsts = qualities.map((_, g) => qualities.slice(0, g).reduce((n, x) => n + x.list.length, 1));
</script>

{#snippet from(s: { name: string; url: string })}<a class="link inline-flex items-center min-h-11 text-note" href={s.url} rel="noopener">Source: {s.name}</a>{/snippet}

<Seo title="15 Officer Like Qualities and the Chetwode motto | {site.name}" description="The 15 Officer Like Qualities (OLQs) in plain English, the Chetwode motto, and quotes on courage and leadership, each with its source." path="/qualities/" />
<Header />
<main id="main" class="relative overflow-x-clip">
	<Falling top={68} />
	<div class="ride"><Vehicle /></div>
	<div class="wrap relative pt-10 pb-24 lg:pt-16 lg:pb-28">
		<h1 class="display display-xl text-big max-w-[11ch]">Fifteen qualities, one motto</h1>
		<p class="mt-6 text-lead max-w-[46ch]">What Officer Like Qualities (OLQs) mean in plain English, the motto of the Indian Military Academy, and quotes worth keeping.</p>
		<div class="mt-8"><Button href="#qualities" arrow>Read the 15 qualities</Button></div>
	</div>
	<Wave />

	<section class="pale relative">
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

	<section id="qualities" class="relative">
		<Falling />
		<Contours />
		<div class="wrap relative pt-14 pb-20 lg:pt-20 lg:pb-28">
			<h2 class="display display-xl text-big max-w-[12ch]"><Rise text="The 15 qualities" /></h2>
			<p class="mt-6 text-lead max-w-[52ch]">These are names for habits you already have in some amount, so there is nothing to memorise. Read one, then answer its question with something you really did.</p>
			{#each qualities as g, n (g.group)}
				<div class="group">
					<div class="side">
						<h3 class="display display-l">{g.group}</h3>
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
			<div class="mt-8"><Button href={resolve('drill/')} arrow>Start the free set</Button></div>
		</div>
	</section>
	<Wave />

	<section class="pale relative">
		<Falling />
		<div class="wrap relative pt-14 pb-20 lg:pt-20 lg:pb-28">
			<h2 class="display display-xl max-w-[12ch]"><Rise text="Words worth keeping" /></h2>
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
			<h2 class="display display-l mt-16 lg:mt-24">Two mottos, in English</h2>
			<ul class="mottos">
				{#each mottos as m (m.who)}
					<li><p class="font-bold">{m.who}</p><p class="display say">{m.text}</p>{@render from(m.source)}</li>
				{/each}
			</ul>
		</div>
	</section>
	<Wave to="theme" />
</main>
<Footer />

<style>
	/* Laptops only: a phone needs the space for the button. */
	.ride { display: none; position: absolute; right: 0; top: 24px; width: 880px; height: 880px; transform: scale(0.58); transform-origin: 100% 0; pointer-events: none; }
	@media (min-width: 1200px) { .ride { display: block; } }

	/* The country is the biggest line and you are the smallest. That is the whole motto. */
	.motto { display: grid; gap: 22px; margin-top: 18px; }
	.motto p { text-wrap: pretty; line-height: 1.02; }
	.motto p:nth-child(1) { font-size: clamp(38px, 8vw, 112px); }
	.motto p:nth-child(2) { font-size: clamp(25px, 4.4vw, 60px); max-width: 24ch; }
	.motto p:nth-child(3) { font-size: clamp(18px, 2.1vw, 29px); max-width: 34ch; line-height: 1.15; letter-spacing: -0.02em; }

	#qualities { scroll-margin-top: 0; }
	.group { display: grid; gap: 14px; margin-top: 64px; }
	.group li { display: grid; grid-template-columns: 52px 1fr; gap: 10px; padding-block: 24px; border-top: 2.5px solid color-mix(in srgb, currentColor 26%, transparent); }
	.num { font-size: 36px; color: var(--big); font-variant-numeric: tabular-nums; }
	h4 { font-weight: 900; font-size: clamp(23px, 2.6vw, 36px); letter-spacing: -0.03em; line-height: 1.05; }

	.quotes { margin-top: 44px; }
	.quotes li { display: grid; gap: 18px; padding-block: 34px; border-top: 2.5px solid var(--line); }
	.quotes blockquote { font-size: clamp(30px, 4.2vw, 60px); line-height: 1.04; text-wrap: pretty; }
	.quotes .long { font-size: clamp(23px, 2.9vw, 42px); line-height: 1.1; letter-spacing: -0.025em; }

	.mottos { display: grid; gap: 14px; margin-top: 28px; }
	.mottos li { padding: 22px; border-radius: 18px; background: var(--accent); color: var(--accent-ink); }
	.say { font-size: clamp(28px, 3.6vw, 52px); margin-block: 14px 10px; }

	@media (min-width: 900px) {
		.group { grid-template-columns: 1fr 1.5fr; gap: 64px; margin-top: 96px; }
		.side { position: sticky; top: 90px; align-self: start; }
		.group li { grid-template-columns: 110px 1fr; padding-block: 32px; }
		.num { font-size: 68px; }
		.quotes li { grid-template-columns: 1.9fr 1fr; gap: 64px; padding-block: 52px; }
		.mottos { grid-template-columns: 1fr 1fr; gap: 18px; }
		.mottos li { padding: 32px; }
	}
</style>
