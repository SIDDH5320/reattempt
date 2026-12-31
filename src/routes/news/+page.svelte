<script lang="ts">
	import { weeks } from '#lib/config/news.js';
	import { openFree } from '#lib/config/plans.js';
	import { site } from '#lib/config/site.js';
	import Button from '#lib/ui/Button.svelte';
	import Contours from '#lib/ui/Contours.svelte';
	import Falling from '#lib/ui/Falling.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Seo from '#lib/ui/Seo.svelte';
	import Wave from '#lib/ui/Wave.svelte';

	/** 0 is the newest week. */
	let at = $state(0);
	const week = $derived(weeks[at]);
	/** Notes are numbered through the whole week. */
	const groups = $derived(week.groups.map((g, i) => ({ ...g, id: g.name.toLowerCase(), from: week.groups.slice(0, i).reduce((n, x) => n + x.notes.length, 1) })));
	const total = $derived(week.groups.reduce((n, g) => n + g.notes.length, 0));
</script>

<Seo title="Weekly news for SSB: defence, India and world | {site.name}" description="Short notes on the week's defence, Indian and world news. Each has its source and one question to help you form your own view." path="/news/" />
<Header />
<main id="main" class="relative">
	<Falling top={68} />
	<div class="wrap relative pt-8 pb-14 lg:pt-16 lg:pb-24">
		<h1 class="display display-xl text-big max-w-[12ch]">The week, in {total} notes</h1>
		<p class="mt-5 text-lead font-extrabold" aria-live="polite">{week.dates}</p>
		<p class="mt-2 text-lead max-w-[46ch]">Read the note, then answer its question aloud. There is no answer key. The opinion has to be yours.</p>
		<nav class="jump" aria-label="Jump to a section">{#each groups as g (g.id)}<a href="#{g.id}">{g.name}</a>{/each}</nav>
		{#if weeks.length > 1}
			<div class="mt-5 flex flex-wrap gap-3">
				{#if at < weeks.length - 1}<Button kind="line" onclick={() => (at += 1)}>Older week</Button>{/if}
				{#if at > 0}<Button kind="line" onclick={() => (at -= 1)}>Newer week</Button>{/if}
			</div>
		{/if}
		<p class="mt-5 text-note">{openFree}</p>
	</div>
	<Wave />
	<div class="pale relative">
		<Falling />
		<Contours />
		<div class="wrap relative pt-10 pb-16 lg:pt-16 lg:pb-24">
			{#each groups as g (g.id)}
				<section id={g.id} aria-labelledby="{g.id}-name">
					<h2 id="{g.id}-name" class="display display-l">{g.name}</h2>
					<ol start={g.from}>
						{#each g.notes as n, i (n.title)}
							<li>
								<span class="no" aria-hidden="true">{g.from + i}</span>
								<div>
									<h3>{n.title}</h3>
									<p class="mt-2 max-w-[62ch]">{n.text}</p>
									<p class="ask"><b>Think about it</b>{n.ask}</p>
									<p class="from">Source: {#each n.sources as s, k (s.url)}{k ? ', ' : ''}<a class="link" href={s.url} rel="noopener">{s.name}</a>{/each}</p>
								</div>
							</li>
						{/each}
					</ol>
				</section>
			{/each}
			<p class="mt-10 text-note max-w-[60ch]">We write these notes in our own words from the sources linked. News changes after we write it, so open the source before you quote a number.</p>
		</div>
	</div>
</main>
<Footer />

<style>
	.jump { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
	.jump a { display: inline-flex; align-items: center; min-height: 46px; padding: 4px 18px; border: 2.5px solid currentColor; border-radius: 9px; font-weight: 800; }
	section { scroll-margin-top: 70px; }
	section + section { margin-top: 48px; }
	ol { list-style: none; margin-top: 12px; }
	li { display: grid; grid-template-columns: 34px 1fr; gap: 8px; padding-block: 24px; border-top: 2.5px solid var(--line); }
	.no { font-weight: 900; font-size: 26px; letter-spacing: -0.04em; line-height: 1; }
	h3 { font-weight: 850; font-size: var(--fs-title); line-height: 1.2; letter-spacing: -0.015em; max-width: 34ch; text-wrap: balance; }
	.ask { margin-top: 14px; padding: 12px 14px; border-radius: 9px; background: var(--accent); color: var(--accent-ink); font-weight: 650; max-width: 62ch; }
	.ask b { display: block; font-size: var(--fs-note); font-weight: 850; }
	.from { margin-top: 10px; font-size: var(--fs-note); line-height: 1.9; }
	@media (min-width: 900px) {
		li { grid-template-columns: 110px 1fr; padding-block: 36px; }
		.no { font-size: 64px; line-height: 0.85; }
		h3 { font-size: 28px; }
		section + section { margin-top: 72px; }
	}
</style>
