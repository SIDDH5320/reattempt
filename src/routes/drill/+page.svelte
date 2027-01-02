<script lang="ts">
	import { flushSync, onMount } from 'svelte';
	import { afterNavigate, beforeNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { answersIn, clockMinutes, freeTries, limits, minutesIn, namesOf, openNames, rewrites, rounds as all, waiting } from '#lib/config/drill.js';
	import { KEEP } from '#lib/config/labels.js';
	import { site } from '#lib/config/site.js';
	import { say } from '#lib/messages/index.js';
	import { logTest } from '#lib/prep/store.js';
	import { runner, type Runner } from '#lib/test-engine/countdown.js';
	import { addTry, readTries, type Tries } from '#lib/test-engine/tries.js';
	import Button from '#lib/ui/Button.svelte';
	import ClockBar from '#lib/ui/ClockBar.svelte';
	import Falling from '#lib/ui/Falling.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Hold from '#lib/ui/Hold.svelte';
	import LiquidClock from '#lib/ui/LiquidClock.svelte';
	import MarkChoices from '#lib/ui/MarkChoices.svelte';
	import Notice from '#lib/ui/Notice.svelte';
	import Paper from '#lib/ui/Paper.svelte';
	import PeopleBox, { type Person } from '#lib/ui/PeopleBox.svelte';
	import Route from '#lib/ui/Route.svelte';
	import Seo from '#lib/ui/Seo.svelte';
	import TestBar from '#lib/ui/TestBar.svelte';

	type Screen = 'start' | 'orders' | 'run' | 'mark' | 'result' | 'again' | 'done';
	type Answer = { round: number; prompt: string; text: string; weak: number[]; mark: string; second: string };
	const BLANK = 'blank';
	/** The whole set, or one test when the address names it, such as /drill/?test=srt. */
	let rounds = $state.raw(all);
	const single = $derived(rounds.length === 1 && all.length > 1);
	const fresh = (): Answer[] => rounds.flatMap((r, round) => r.items.map((prompt) => ({ round, prompt, text: '', weak: [], mark: '', second: '' })));

	let screen = $state<Screen>('start');
	let answers = $state(fresh());
	let tries = $state.raw<Tries>({});
	const triesLeft = (x: { id: string }) => Math.max(0, freeTries - (tries[x.id] ?? 0));
	const open = $derived(all.filter(triesLeft));
	/** Nothing left to take on this page. */
	const used = $derived(!rounds.some(triesLeft));
	const done = $derived(all.filter((x) => !triesLeft(x)));
	const lastTry = $derived(rounds.filter((x) => triesLeft(x) === 1));
	/** The clock is stopped and the question is hidden. */
	let hold = $state<'' | 'pause' | 'quit'>('');
	let r = $state(0);
	let step = $state(0);
	let left = $state(0);
	let over = $state(false);
	/** Which situation is open, which answer is being marked, which one is being rewritten. */
	let at = $state(0);
	let nudge = $state(false);
	let people = $state<Person[]>([]);
	let hero = $state(0);
	let title = $state('');
	let run: Runner | undefined;
	let wait: ReturnType<typeof setTimeout> | undefined;
	let field = $state<HTMLInputElement | HTMLTextAreaElement>();
	let heading = $state<HTMLElement>();

	const round = $derived(rounds[r]);
	const part = $derived(round.steps[Math.min(step, round.steps.length - 1)]);
	const mine = $derived(answers.filter((a) => a.round === r));
	const current = $derived(part.does === 'word' ? mine[Math.min(step, mine.length - 1)] : part.does === 'react' ? mine[at] : mine[0]);
	const written = $derived(answers.filter((a) => a.text));
	const marking = $derived(written[Math.min(at, written.length - 1)]);
	const nameOf = (a: Answer) => (a.mark === BLANK ? 'Left blank' : (rounds[a.round].marks.find((m) => m.id === a.mark)?.name ?? ''));
	const headOf = (a: Answer) => (rounds[a.round].id === 'wat' ? a.prompt : `${rounds[a.round].name}${rounds[a.round].items.length > 1 ? ` ${answers.filter((b) => b.round === a.round).indexOf(a) + 1}` : ''}`);
	/** The mistakes, most common first. */
	const piles = $derived.by(() => {
		const map = new Map<string, Answer[]>();
		for (const a of answers) if (a.mark && a.mark !== KEEP) map.set(nameOf(a), [...(map.get(nameOf(a)) ?? []), a]);
		return [...map].map(([name, list]) => ({ name, list })).sort((a, b) => b.list.length - a.list.length);
	});
	/** Written answers from the biggest pile. A blank has nothing to correct. */
	const redo = $derived((piles.find((p) => p.name !== 'Left blank')?.list ?? []).slice(0, rewrites));
	const fixing = $derived(redo[Math.min(at, redo.length - 1)]);
	const advice = $derived(fixing && rounds[fixing.round].marks.find((m) => m.id === fixing.mark));
	const summary = $derived(!written.length ? say.drill.allBlank : redo.length ? undefined : piles.length ? say.drill.blanks : say.drill.allKept);
	const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

	function go(next: Screen) {
		flushSync(() => ((screen = next), (nudge = false), (hold = '')));
		scrollTo(0, 0);
		// Focus inside the tap, so the phone keyboard opens at once.
		(field ?? heading)?.focus({ preventScroll: true });
	}
	function start() {
		choose();
		if (used) return go('start');
		people = [];
		hero = r = 0;
		title = '';
		if (screen === 'start' && !calm() && document.startViewTransition) document.startViewTransition(() => go('orders'));
		else go('orders');
	}
	function begin() {
		run = runner(round.steps.map((s) => s.seconds));
		step = at = 0;
		left = round.steps[0].seconds;
		over = false;
		go('run');
	}
	function check() {
		if (!run) return;
		const now = run.at();
		left = now.left;
		if (now.done) return end();
		if (now.step === step) return;
		flushSync(() => (step = now.step));
		if (part.does !== 'word') scrollTo(0, 0);
		field?.focus({ preventScroll: true });
	}
	function finish() {
		run?.skip();
		check();
	}
	function end() {
		run = undefined;
		for (const a of mine) a.text = a.text.trim();
		count();
		over = true;
		const next = () => {
			if (r < rounds.length - 1) {
				r += 1;
				return go('orders');
			}
			toMarking();
		};
		if (calm()) next();
		else wait = setTimeout(next, 700);
	}
	/** One finished test: a try is used, and My Prep counts it for today. */
	function count() {
		tries = addTry(round.id, tries);
		logTest(round.name);
	}
	function toMarking() {
		for (const a of answers) a.mark = a.text ? '' : BLANK;
		at = 0;
		go(written.length ? 'mark' : 'result');
	}
	function stop(why: 'pause' | 'quit') {
		check();
		// The time ran out in the same moment.
		if (over && screen === 'run') return;
		run?.pause();
		if (screen === 'orders' && !written.length) return quit();
		hold = why;
		scrollTo(0, 0);
	}
	function carryOn() {
		run?.resume();
		flushSync(() => (hold = ''));
		(field ?? heading)?.focus({ preventScroll: true });
	}
	/** Quit early but keep what was written. Questions the student never reached are not counted as blanks. */
	function markNow() {
		run = undefined;
		for (const a of answers) a.text = a.text.trim();
		if (screen === 'run' && mine.some((a) => a.text)) count();
		answers = answers.filter((a) => a.text);
		toMarking();
	}
	function quit() {
		run = undefined;
		choose();
		go('start');
	}
	const pick = (i: number) => (marking.weak = marking.weak.includes(i) ? marking.weak.filter((w) => w !== i) : [...marking.weak, i]);
	function marked() {
		if (!marking.mark) return void (nudge = true);
		if (at === written.length - 1) return go('result');
		at += 1;
		go('mark');
	}
	function rewrite() {
		at = 0;
		for (const a of redo) a.second = '';
		go('again');
	}
	function rewritten() {
		if (at === redo.length - 1) return go('done');
		at += 1;
		go('again');
	}

	/** Picks the tests from the address and leaves out the ones with no tries left. */
	function choose() {
		tries = { ...tries, ...readTries() };
		const one = all.filter((x) => x.id === new URLSearchParams(location.search).get('test'));
		rounds = one.length ? one : open.length ? open : all;
		answers = fresh();
	}

	afterNavigate(() => screen === 'start' && choose());
	onMount(() => {
		const timer = setInterval(check, 100);
		document.addEventListener('visibilitychange', check);
		return () => (clearInterval(timer), clearTimeout(wait), document.removeEventListener('visibilitychange', check));
	});
	// Nothing is saved, so ask before the student loses the paper.
	beforeNavigate((nav) => {
		if (screen === 'start' || screen === 'done' || !written.some((a) => a.text.trim())) return;
		if (nav.type === 'leave' || !confirm('Leave this set? Your answers are not saved, so they will be gone.')) nav.cancel();
	});
</script>

<Seo title="Free SSB practice set: {openNames} on a real clock | {site.name}" description="{answersIn(all)} answers on a real clock, about {clockMinutes} minutes. Then mark your own paper and write the weak ones again. Free, no login." path="/drill/" />

{#snippet time()}<h1 class="time display display-xl"><span>Time</span></h1>{/snippet}

{#snippet counted()}<p class="mt-8 text-note">This is practice, not an official assessment. Nothing you wrote was saved. That you finished is counted in <a class="link" href={resolve('prep/')}>My Prep</a>.</p>{/snippet}

{#snippet next()}
	{#if !used}<Button onclick={start}>Take {single ? rounds[0].name : 'the set'} once more</Button><Button kind="line" href={resolve('tests/')}>See all the tests</Button>
	{:else}<Button href={resolve('tests/')} arrow>See all the tests</Button>{/if}
{/snippet}

<div class={["relative min-h-svh pb-12", { pale: screen !== 'start' && screen !== 'orders' && screen !== 'result' }]}>
	{#if screen === 'start'}<Falling />{/if}
	{#if screen === 'start' || screen === 'result' || screen === 'done'}<Header />{/if}
	<main id="main" class={["wrap column relative", screen === 'result' || screen === 'start' ? "roomy pt-8 lg:pt-16" : screen === 'done' ? "pt-8 lg:pt-16" : "mid pt-3"]}>
		{#if hold}
			<Hold title={hold === 'pause' ? 'Paused' : 'Quit this test?'} message={hold === 'pause' ? say.hold.paused : screen === 'mark' || screen === 'again' ? say.hold.quitMarking : say.hold.quit}
				oncarry={carryOn} onmark={(screen === 'run' || screen === 'orders') && written.some((a) => a.text.trim()) ? markNow : undefined} onquit={quit} />
		{:else if screen === 'start' && used}
			<h1 bind:this={heading} tabindex="-1" class="display text-[clamp(34px,9vw,92px)] text-big outline-none">{single ? `Free ${rounds[0].name}` : 'The free set'}</h1>
			<div class="mt-7 max-w-[560px]"><Notice message={say.used} /></div>
			<div class="act max-w-[420px]">
				{#if open.length}<Button href={resolve('drill/')} arrow>Take {namesOf(open.map((x) => x.name))}</Button><Button kind="line" href={resolve('tests/')}>See all the tests</Button>
				{:else}<Button href={resolve('tests/')} arrow>See all the tests</Button>{/if}
			</div>
			<p class="mt-5 text-note max-w-[46ch]">The full tests are being prepared. We will post on Instagram, <a class="link" href={site.instagram} rel="noopener">{site.instagramName}</a>, when they open.</p>
		{:else if screen === 'start'}
			<h1 bind:this={heading} tabindex="-1" class="display text-[clamp(34px,9vw,92px)] text-big outline-none">{single ? `Free ${rounds[0].name}` : 'The free set'}</h1>
			<p class="mt-5 text-intro max-w-[34ch]">{answersIn(rounds) === 1 ? '1 answer' : `${answersIn(rounds)} answers`}. About {minutesIn(rounds)} minutes on the clock. Then you mark your own paper.</p>
			<div class="mt-8 max-w-[560px]"><Route stops={[...rounds.map((x) => ({ name: x.name, note: x.count })), { name: 'Mark', note: 'your paper' }]} grow={0} /></div>
			<div class="act"><Button onclick={start} arrow>{single ? `Start ${rounds[0].name}` : 'Start the set'}</Button></div>
			{#if single && open.length > 1}<p class="mt-3"><a class="link inline-flex min-h-11 items-center text-text" href={resolve('drill/')}>Or take {open.length === all.length ? 'the whole free set' : namesOf(open.map((x) => x.name))}, about {minutesIn(open)} minutes</a></p>{/if}
			<p class="mt-5 text-text font-extrabold">{lastTry.length === rounds.length ? 'This is your last try.' : lastTry.length ? `Last try at ${namesOf(lastTry.map((x) => x.name))}.` : `You get ${freeTries} tries at each test.`}{#if !single && done.length}{' '}You have finished your tries at {namesOf(done.map((x) => x.name))}.{/if}</p>
			<p class="mt-2 text-note max-w-[46ch]">{say.drill.promise}</p>
			{#if waiting.length}<p class="mt-2 text-note">{namesOf(waiting)} will join when {waiting.length > 1 ? 'their pictures are' : 'its picture is'} ready.</p>{/if}
		{:else if screen === 'orders'}
			<TestBar onquit={() => stop('quit')} />
			<Route stops={[...rounds.map((x) => ({ name: x.name })), { name: 'Mark' }]} at={r} />
			<h1 bind:this={heading} tabindex="-1" class="orders display text-big outline-none"><span style:view-transition-name={r ? undefined : 'round'}>{round.name}</span></h1>
			<p class="mt-4 text-intro font-extrabold">{round.count}, {round.time}</p>
			<p class="mt-2 text-text">{round.orders}</p>
			<div class="act"><Button onclick={begin}>Begin {round.name}</Button></div>
		{:else if screen === 'run'}
			{#if part.does === 'word'}
				<TestBar onpause={() => stop('pause')} onquit={() => stop('quit')} hidden={over}><LiquidClock {left} total={part.seconds} size={92} /></TestBar>
				<div class="text-center">
					{#if over}<div class="mt-6">{@render time()}</div>{:else}{#key step}<h1 class="pop display mt-6 pb-[0.14em] text-[clamp(40px,13vw,104px)]">{current.prompt}</h1>{/key}{/if}
				</div>
				<label class="sr-only" for="answer">Your answer for {current.prompt}</label>
				<input id="answer" bind:this={field} bind:value={current.text} maxlength={limits.word} autocomplete="off" autocapitalize="sentences" spellcheck="false" readonly={over} />
			{:else}
				<TestBar onpause={() => stop('pause')} onquit={() => stop('quit')} hidden={over} />
				<ClockBar {left} total={part.seconds} label={part.does === 'react' ? `${at + 1} of ${mine.length}` : { look: round.name, box: 'The box', story: 'Your story', speak: 'Say it aloud', word: '' }[part.does]} />
				{#if over}<div class="mt-8">{@render time()}</div>
				{:else if part.does === 'look'}
					<img class={["pic", { hazy: round.id === 'ppdt' }]} src={round.pictures?.[0].src} alt="Drawn for this test. If you cannot see it, skip this story." />
					<p class="mt-4 text-center">Look only. {round.id === 'ppdt' ? 'The box' : 'Writing'} comes next.</p>
				{:else if part.does === 'react'}
					<h1 class="mt-6 text-[clamp(18px,4.8vw,26px)] font-extrabold leading-[1.3]">{current.prompt}</h1>
					<label class="sr-only" for="answer">What you would do in situation {at + 1}</label>
					<textarea id="answer" class="short" bind:this={field} bind:value={current.text} maxlength={limits.react} autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>
					<div class="pair">
						{#if at}<Button kind="line" onclick={() => ((at -= 1), field?.focus())}>Back</Button>{/if}
						{#if at < mine.length - 1}<Button onclick={() => ((at += 1), field?.focus())}>Next situation</Button>{:else}<Button onclick={finish}>I have finished</Button>{/if}
					</div>
				{:else if part.does === 'box'}
					<div class="mt-4"><PeopleBox bind:people bind:hero /></div>
					<label class="mt-4 block font-extrabold" for="title">Title / Action</label>
					<input id="title" bind:value={title} maxlength="80" autocomplete="off" spellcheck="false" />
				{:else if part.does === 'story'}
					{#if round.id === 'ppdt' && (title || people[hero])}<p class="mt-4 flex justify-between gap-4 font-extrabold"><span>{title}</span>{#if people[hero]}<span class="hand font-normal">{people[hero].sex} {people[hero].age} {people[hero].mood}</span>{/if}</p>{/if}
					<h1 class="sr-only">Write your story</h1>
					<label class="sr-only" for="answer">Your story</label>
					<textarea id="answer" bind:this={field} bind:value={current.text} maxlength={limits.story} autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>
					<div class="act"><Button onclick={finish}>I have finished</Button></div>
				{:else}
					<h1 class="display display-l mt-8">Now tell your story aloud</h1>
					<p class="mt-5 text-text">Stand up and speak as if a group is in front of you. Your written story is hidden. Nothing is recorded.</p>
					<div class="act"><Button onclick={finish}>I have finished</Button></div>
				{/if}
			{/if}
		{:else if screen === 'mark'}
			<TestBar onquit={() => stop('quit')} />
			<div class="flex justify-between font-extrabold"><span>Mark your paper</span><span>{at + 1} of {written.length}</span></div>
			<div class="ticks" aria-hidden="true">{#each written as a, i (i)}<i class={{ on: i <= at }}></i>{/each}</div>
			{#key at}
				<div class="turn"><Paper word={headOf(marking)} note={rounds[marking.round].name} line={marking.text} weak={marking.weak} onpick={pick} /></div>
				{#if rounds[marking.round].id === 'srt'}<p class="mt-4 text-note">{marking.prompt}</p>{/if}
				<h1 bind:this={heading} tabindex="-1" class="display mt-6 text-[clamp(23px,6vw,36px)] outline-none">What went wrong here?</h1>
				<p class="mt-2 mb-4 text-note">Tap any weak words to underline them. Then pick one.</p>
				<MarkChoices marks={rounds[marking.round].marks} keep={rounds[marking.round].keep} bind:choice={marking.mark} />
			{/key}
			{#if nudge && !marking.mark}<div class="mt-5"><Notice message={say.drill.notMarked} live /></div>{/if}
			<div class="act"><Button onclick={marked}>{at === written.length - 1 ? 'See your paper' : 'Next answer'}</Button></div>
		{:else if screen === 'result'}
			{#if piles.length}
				<h1 bind:this={heading} tabindex="-1" class="top display text-big outline-none"><i>{piles[0].list.length}</i><span>{piles[0].name}</span></h1>
				<p class="mt-4 text-lead">Your most common mistake in {answers.length} answers. You did the marking. {written.length < answers.length ? 'We only counted the blanks.' : ''}</p>
				{#if piles.length > 1}<ul class="piles">{#each piles.slice(1) as p (p.name)}<li><b>{p.list.length}</b>{p.name}</li>{/each}</ul>{/if}
			{:else}
				<h1 bind:this={heading} tabindex="-1" class="display display-xl text-big outline-none">Your paper</h1>
			{/if}
			{#if summary}<div class="mt-7 max-w-[560px]"><Notice message={summary} /></div>{/if}
			<div class="act max-w-[420px]">
				{#if redo.length}<Button onclick={rewrite}>Rewrite {redo.length === 1 ? 'this answer' : `${redo.length} answers`}</Button>{:else}{@render next()}{/if}
			</div>
			<div class="papers">
				{#each answers as a, i (i)}<Paper word={headOf(a)} line={a.text || ' '} weak={a.weak} stamp={nameOf(a)} deal={i * 60} />{/each}
			</div>
			{@render counted()}
		{:else if screen === 'again'}
			<TestBar onquit={() => stop('quit')} />
			<div class="flex justify-between font-extrabold"><span>Write it again</span><span>{at + 1} of {redo.length}. No clock.</span></div>
			{#key at}
				<div class="mt-5"><Paper word={headOf(fixing)} note="First try" line={fixing.text} weak={fixing.weak} stamp={nameOf(fixing)} slam /></div>
				{#if rounds[fixing.round].id === 'srt'}<p class="mt-4 text-note">{fixing.prompt}</p>{/if}
				<h1 bind:this={heading} tabindex="-1" class="mt-6 text-title font-extrabold leading-tight outline-none">{advice?.issue} {advice?.fix}</h1>
				<label class="mt-5 block font-extrabold" for="answer">Second try</label>
				<textarea id="answer" class={{ short: rounds[fixing.round].id !== 'tat' && rounds[fixing.round].id !== 'ppdt' }} bind:value={fixing.second} maxlength={limits.story} autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>
			{/key}
			<div class="act"><Button onclick={rewritten}>{at === redo.length - 1 ? 'Compare both' : fixing.second.trim() ? 'Next answer' : 'Skip this one'}</Button></div>
		{:else}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">Before and after</h1>
			{#each redo as a (a)}
				<section class="mb-8 grid gap-3">
					<Paper word={headOf(a)} note="First try" line={a.text} weak={a.weak} stamp={nameOf(a)} dim={!!a.second.trim()} />
					{#if a.second.trim()}<Paper word={headOf(a)} note="Second try" line={a.second.trim()} />{/if}
				</section>
			{/each}
			{#if redo.some((a) => a.second.trim())}<Notice message={say.drill.done} />{/if}
			<div class="act">{@render next()}</div>
			{@render counted()}
		{/if}
	</main>
</div>
{#if screen === 'start' || screen === 'result' || screen === 'done'}<Footer />{/if}

<style>
	.act { margin-top: 28px; display: grid; gap: 12px; }
	.pair { margin-top: 14px; display: flex; gap: 10px; }
	.pair > :global(:last-child) { flex: 1; }
	.pop { animation: pop 0.4s both var(--pop); overflow-wrap: anywhere; }
	:is(#answer, #title) { width: 100%; margin-top: 20px; background: var(--sheet); border: 3px solid var(--ink); border-radius: 9px; font-size: 20px; font-weight: 550; line-height: 1.4; padding: 12px 14px; caret-color: var(--mark); }
	#title { margin-top: 6px; }
	textarea { display: block; height: clamp(220px, 46svh, 460px); resize: none; }
	textarea.short { height: 124px; margin-top: 14px; }
	.pic { margin: 22px auto 0; width: 100%; max-height: 62svh; object-fit: contain; border-radius: 9px; }
	.hazy { filter: blur(5px) grayscale(1) contrast(0.85); }
	.time { overflow: hidden; }
	.time span { display: block; animation: rise var(--t-page) both var(--pop); }
	.orders { margin-top: 34px; font-size: clamp(72px, 25vw, 210px); line-height: 0.86; overflow: hidden; }
	.orders span { display: block; width: fit-content; animation: rise var(--t-move) both var(--ease); }
	.ticks { display: flex; gap: 5px; margin: 12px 0 18px; }
	.ticks i { flex: 1; height: 6px; border-radius: 6px; background: var(--line); }
	.ticks .on { background: var(--ink); }
	.turn { animation: turn var(--t-page) both var(--ease); }
	.top { display: flex; align-items: end; gap: 0.18em; flex-wrap: wrap; font-size: clamp(38px, 11vw, 120px); line-height: 0.9; text-transform: uppercase; }
	.top i { font-style: normal; font-size: 1.9em; line-height: 0.76; }
	.piles { margin-top: 18px; max-width: 420px; }
	.piles li { display: flex; gap: 14px; align-items: baseline; padding: 8px 0; border-top: 2.5px solid currentColor; font-weight: 800; font-size: 20px; }
	.piles b { font-weight: 900; font-size: 26px; min-width: 1.1em; }
	.papers { display: grid; gap: 14px; margin-top: 34px; align-items: start; }
	@media (min-width: 720px) { .papers { grid-template-columns: 1fr 1fr; } }
	@keyframes pop { from { transform: scale(0.6); opacity: 0; } }
	@keyframes rise { from { transform: translateY(112%); } }
	@keyframes turn { from { transform: translateX(24px); opacity: 0; } }
	/* Phones: smaller type. */
	@media (max-width: 699px) {
		:is(#answer, #title) { font-size: 17px; }
		.piles li { font-size: 17px; }
		.piles b { font-size: 22px; }
	}
</style>
