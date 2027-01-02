<script lang="ts">
	import { flushSync, onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { KEEP, keepAsk, labels } from '#lib/config/labels.js';
	import { site } from '#lib/config/site.js';
	import { trial } from '#lib/config/trial.js';
	import { say } from '#lib/messages/index.js';
	import { runner, type Runner } from '#lib/test-engine/countdown.js';
	import Button from '#lib/ui/Button.svelte';
	import Falling from '#lib/ui/Falling.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Hold from '#lib/ui/Hold.svelte';
	import LiquidClock from '#lib/ui/LiquidClock.svelte';
	import MarkChoices from '#lib/ui/MarkChoices.svelte';
	import Notice from '#lib/ui/Notice.svelte';
	import Paper from '#lib/ui/Paper.svelte';
	import Seo from '#lib/ui/Seo.svelte';
	import TestBar from '#lib/ui/TestBar.svelte';

	type Step = 'ready' | 'write' | 'mark' | 'again' | 'rewrite' | 'done';
	let step = $state<Step>('ready');
	let turn = $state(0);
	let first = $state('');
	let second = $state('');
	let choice = $state('');
	let weak = $state<number[]>([]);
	let nudge = $state(false);
	let over = $state(false);
	let left = $state(trial.secondsPerWord);
	let field = $state<HTMLInputElement>();
	let heading = $state<HTMLElement>();
	let clock: Runner | undefined;
	/** The clock is stopped and the word is hidden. */
	let hold = $state<'' | 'pause' | 'quit'>('');
	let wait: ReturnType<typeof setTimeout> | undefined;

	const word = $derived(trial.words[turn]);
	const label = $derived(labels.find((l) => l.id === choice));
	/** Every word once. After the last one the free set comes next, not the same words again. */
	const lastWord = $derived(turn >= trial.words.length - 1);
	const writing = $derived(step === 'write' || step === 'rewrite');

	function go(next: Step) {
		flushSync(() => ((step = next), (hold = '')));
		scrollTo(0, 0);
		// Focus inside the tap, so the phone keyboard opens at once.
		(field ?? heading)?.focus();
	}
	function begin(next: 'write' | 'rewrite') {
		if (next === 'write') {
			first = choice = '';
			weak = [];
		}
		second = '';
		over = false;
		left = trial.secondsPerWord;
		clock = runner([trial.secondsPerWord]);
		go(next);
	}
	function timeUp() {
		clock = undefined;
		first = first.trim();
		second = second.trim();
		over = true;
		const next = step === 'write' ? 'mark' : 'done';
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go(next);
		// "Time" holds for a moment, then the answer box itself becomes the paper.
		wait = setTimeout(() => {
			if (document.startViewTransition) document.startViewTransition(() => go(next));
			else go(next);
		}, 600);
	}
	const pick = (i: number) => (weak = weak.includes(i) ? weak.filter((w) => w !== i) : [...weak, i]);
	const typed = (e: KeyboardEvent) => e.key === 'Enter' && field?.blur();
	function marked() {
		if (!choice) return void (nudge = true);
		go(choice === KEEP ? 'done' : 'again');
	}
	function another() {
		turn += 1;
		choice = '';
		weak = [];
		nudge = false;
		first = second = '';
		go('ready');
	}
	function check() {
		if (!clock) return;
		const now = clock.at();
		left = now.left;
		if (now.done) timeUp();
	}
	function stop(why: 'pause' | 'quit') {
		check();
		if (!clock) return;
		clock.pause();
		hold = why;
		scrollTo(0, 0);
	}
	function carryOn() {
		clock?.resume();
		flushSync(() => (hold = ''));
		field?.focus();
	}
	function quit() {
		clock = undefined;
		first = second = choice = '';
		weak = [];
		go('ready');
	}
	onMount(() => {
		const timer = setInterval(check, 100);
		document.addEventListener('visibilitychange', check);
		return () => (clearInterval(timer), clearTimeout(wait), document.removeEventListener('visibilitychange', check));
	});

	const result = $derived(choice === KEEP ? say.trial.keep : !second ? say.trial.blankAgain : second === first ? say.trial.same : say.trial.done);
</script>

<Seo title="Try one WAT word in {trial.secondsPerWord} seconds, free | {site.name}" description="One word, {trial.secondsPerWord} seconds, your first thought. Then mark your own answer and write it again. Free, no login." path="/try/" />

<div class={["relative min-h-svh pb-12", { pale: step !== 'ready' }]}>
	{#if step === 'ready'}<Falling />{/if}
	{#if !writing}<Header />{/if}
	<main id="main" class={["relative mx-auto w-full max-w-[640px] px-[18px]", writing ? "pt-3" : "pt-8"]}>
		{#if step === 'ready'}
			<h1 bind:this={heading} tabindex="-1" class="display text-[clamp(34px,9vw,84px)] text-big outline-none">Ready, candidate?</h1>
			<p class="mt-6 text-intro">{say.trial.intro.replace('{s}', String(trial.secondsPerWord))}</p>
			<p class="mt-2">{say.trial.promise}</p>
			<div class="act"><Button onclick={() => begin('write')}>Begin</Button></div>
		{:else if hold}
			<Hold title={hold === 'pause' ? 'Paused' : 'Quit this word?'} message={hold === 'pause' ? say.hold.paused : say.hold.quitWord} oncarry={carryOn} onquit={quit} />
		{:else if writing}
			<TestBar onpause={() => stop('pause')} onquit={() => stop('quit')} hidden={over}><LiquidClock {left} total={trial.secondsPerWord} /></TestBar>
			<div class="text-center">
				{#key over}<h1 class={["display mt-8 pb-[0.14em] text-[clamp(42px,14vw,112px)]", over ? "time" : "pop"]}>{#if over}<span>Time</span>{:else}{word}{/if}</h1>{/key}
			</div>
			<label class="sr-only" for="answer">Your answer for {word}</label>
			{#if step === 'write'}
				<input id="answer" bind:this={field} bind:value={first} maxlength={trial.maxLetters} autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" readonly={over} onkeydown={typed} />
			{:else}
				<input id="answer" bind:this={field} bind:value={second} maxlength={trial.maxLetters} autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" readonly={over} onkeydown={typed} />
			{/if}
		{:else if step === 'mark' && !first}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">Time is up</h1>
			<Notice message={say.trial.blank} />
			<div class="act"><Button onclick={() => begin('write')}>Try the same word</Button></div>
		{:else if step === 'mark'}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">What went wrong here?</h1>
			<div class="answer"><Paper {word} note="Your answer" line={first} {weak} onpick={pick} /></div>
			<p class="mt-5 mb-5 text-note">Tap any weak words to underline them. Then pick one.</p>
			<MarkChoices marks={labels} keep={keepAsk.wat} bind:choice />
			{#if nudge && !choice}<div class="mt-5"><Notice message={say.trial.notMarked} live /></div>{/if}
			<div class="act"><Button onclick={marked}>Mark it</Button></div>
		{:else if step === 'again'}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">Now write it again</h1>
			<Paper {word} note="You marked this" line={first} {weak} stamp={label?.name} slam />
			<p class="mt-8 text-lead"><b class="block text-title leading-tight font-extrabold mb-1">{label?.issue}</b>{label?.fix} Same word, {trial.secondsPerWord} seconds.</p>
			<div class="act"><Button onclick={() => begin('rewrite')}>Begin</Button></div>
		{:else}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">{word}</h1>
			<div class="grid gap-4">
				<div class={{ moved: second }}><Paper word="First try" line={first} {weak} stamp={label?.name} dim={!!second} /></div>
				{#if second}<div class="answer"><Paper word="Second try" line={second} /></div>{/if}
			</div>
			<div class="mt-8"><Notice message={result} /></div>
			<div class="act">
				{#if choice !== KEEP && (!second || second === first)}<Button onclick={() => begin('rewrite')}>Try the second time again</Button>{#if lastWord}<Button kind="line" href={resolve('drill/')}>Take the free set</Button>{:else}<Button kind="line" onclick={another}>Another word</Button>{/if}
				{:else}{#if lastWord}<Button href={resolve('drill/')} arrow>Take the free set</Button>{:else}<Button onclick={another}>Another word</Button>{/if}<Button kind="line" href={resolve('tests/')}>See all the tests</Button>{/if}
			</div>
			<p class="mt-6 text-note">This is practice, not an official assessment. Nothing you wrote was saved.</p>
		{/if}
	</main>
</div>
{#if !writing}<Footer />{/if}

<style>
	.act { margin-top: 30px; display: grid; gap: 12px; }
	.pop { animation: pop 0.4s both var(--pop); overflow-wrap: anywhere; }
	#answer { width: 100%; margin-top: 34px; background: var(--sheet); border: 3px solid var(--ink); border-radius: 9px; font-size: 22px; font-weight: 550; padding: 13px 14px; caret-color: var(--mark); }
	.answer, #answer { view-transition-name: answer; }
	.time { overflow: hidden; }
	.time span { display: block; animation: rise var(--t-page) both var(--pop); }
	.moved { animation: settle var(--t-show) both var(--ease); }
	@keyframes rise { from { transform: translateY(112%); } }
	@keyframes settle { from { transform: translateY(48px); } }
	@keyframes pop { from { transform: scale(0.6); opacity: 0; } }
	/* Phones: smaller type. */
	@media (max-width: 699px) {
		#answer { font-size: 18px; }
	}
</style>
