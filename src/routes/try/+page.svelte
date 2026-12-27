<script lang="ts">
	import { flushSync, onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { KEEP, labels } from '#lib/config/labels.js';
	import { site } from '#lib/config/site.js';
	import { trial } from '#lib/config/trial.js';
	import { say } from '#lib/messages/index.js';
	import { countdown, type Countdown } from '#lib/test-engine/countdown.js';
	import Button from '#lib/ui/Button.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import LiquidClock from '#lib/ui/LiquidClock.svelte';
	import Notice from '#lib/ui/Notice.svelte';
	import Paper from '#lib/ui/Paper.svelte';
	import Seo from '#lib/ui/Seo.svelte';

	type Step = 'ready' | 'write' | 'mark' | 'again' | 'rewrite' | 'done';
	let step = $state<Step>('ready');
	let turn = $state(0);
	let first = $state('');
	let second = $state('');
	let choice = $state('');
	let nudge = $state(false);
	let left = $state(trial.secondsPerWord);
	let field = $state<HTMLInputElement>();
	let heading = $state<HTMLElement>();
	let clock: Countdown | undefined;

	const word = $derived(trial.words[turn % trial.words.length]);
	const label = $derived(labels.find((l) => l.id === choice));
	const writing = $derived(step === 'write' || step === 'rewrite');

	function go(next: Step) {
		flushSync(() => (step = next));
		scrollTo(0, 0);
		// Focus inside the tap, so the phone keyboard opens at once.
		(field ?? heading)?.focus();
	}
	function begin(next: 'write' | 'rewrite') {
		if (next === 'write') first = '';
		second = '';
		left = trial.secondsPerWord;
		clock = countdown(trial.secondsPerWord);
		go(next);
	}
	function timeUp() {
		clock = undefined;
		first = first.trim();
		second = second.trim();
		go(step === 'write' ? 'mark' : 'done');
	}
	function marked() {
		if (!choice) return void (nudge = true);
		go(choice === KEEP ? 'done' : 'again');
	}
	function another() {
		turn += 1;
		choice = '';
		nudge = false;
		first = second = '';
		go('ready');
	}
	function check() {
		if (!clock) return;
		left = clock.left();
		if (clock.done()) timeUp();
	}
	onMount(() => {
		const timer = setInterval(check, 100);
		document.addEventListener('visibilitychange', check);
		return () => (clearInterval(timer), document.removeEventListener('visibilitychange', check));
	});

	const result = $derived(choice === KEEP ? say.trial.keep : !second ? say.trial.blankAgain : second === first ? say.trial.same : say.trial.done);
</script>

<Seo title="Try one WAT word in {trial.secondsPerWord} seconds, free | {site.name}" description="One word, {trial.secondsPerWord} seconds, your first thought. Then mark your own answer and write it again. Free, no login." path="/try/" />

<div class={["min-h-svh pb-12", { pale: step !== 'ready' }]}>
	{#if !writing}<Header />{/if}
	<main id="main" class={["mx-auto w-full max-w-[640px] px-[18px]", writing ? "pt-6" : "pt-8"]}>
		{#if step === 'ready'}
			<h1 bind:this={heading} tabindex="-1" class="display text-[clamp(44px,12vw,84px)] text-big outline-none">Ready, candidate?</h1>
			<p class="mt-6 text-[20px]">{say.trial.intro.replace('{s}', String(trial.secondsPerWord))}</p>
			<p class="mt-2">{say.trial.promise}</p>
			<div class="act"><Button onclick={() => begin('write')}>Begin</Button></div>
		{:else if writing}
			<div class="text-center">
				<div class="flex justify-center"><LiquidClock {left} total={trial.secondsPerWord} /></div>
				<h1 class="display pop mt-8 text-[clamp(52px,17vw,112px)]">{word}</h1>
			</div>
			<label class="sr-only" for="answer">Your answer for {word}</label>
			{#if step === 'write'}
				<input id="answer" bind:this={field} bind:value={first} maxlength={trial.maxLetters} autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" />
			{:else}
				<input id="answer" bind:this={field} bind:value={second} maxlength={trial.maxLetters} autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" />
			{/if}
		{:else if step === 'mark' && !first}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">Time is up</h1>
			<Notice message={say.trial.blank} />
			<div class="act"><Button onclick={() => begin('write')}>Try the same word</Button></div>
		{:else if step === 'mark'}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">What went wrong here?</h1>
			<Paper {word} note="Your answer" line={first} />
			<fieldset class="mt-6 border-t-2 border-ink">
				<legend class="sr-only">Mark your answer</legend>
				{#each labels as l (l.id)}
					<label class="row"><input type="radio" name="mark" value={l.id} bind:group={choice} /><span><b>{l.name}</b>{l.ask}</span></label>
				{/each}
				<label class="row"><input type="radio" name="mark" value={KEEP} bind:group={choice} /><span><b>Nothing, I would keep it</b>It is my own thought, and it is clear.</span></label>
			</fieldset>
			{#if nudge && !choice}<div class="mt-5"><Notice message={say.trial.notMarked} live /></div>{/if}
			<div class="act"><Button onclick={marked}>Mark it</Button></div>
		{:else if step === 'again'}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">Now write it again</h1>
			<Paper {word} note="You marked this" line={first} stamp={label?.name} />
			<p class="mt-8 text-[19px]"><b class="block text-[22px] leading-tight font-extrabold mb-1">{label?.issue}</b>{label?.fix} Same word, {trial.secondsPerWord} seconds.</p>
			<div class="act"><Button onclick={() => begin('rewrite')}>Begin</Button></div>
		{:else}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">{word}</h1>
			<div class="grid gap-4">
				<Paper word="First try" line={first} stamp={label?.name} />
				{#if second}<Paper word="Second try" line={second} />{/if}
			</div>
			<div class="mt-8"><Notice message={result} /></div>
			<div class="act">
				{#if choice !== KEEP && (!second || second === first)}<Button onclick={() => begin('rewrite')}>Try the second time again</Button><Button kind="line" onclick={another}>Another word</Button>
				{:else}<Button onclick={another}>Another word</Button><Button kind="line" href={resolve('tests/')}>See all the tests</Button>{/if}
			</div>
			<p class="mt-6 text-[15.5px]">This is practice, not an official assessment. Nothing you wrote was saved.</p>
		{/if}
	</main>
</div>
{#if !writing}<Footer />{/if}

<style>
	.act { margin-top: 30px; display: grid; gap: 12px; }
	.pop { animation: pop 0.4s both var(--pop); overflow-wrap: anywhere; }
	#answer { width: 100%; margin-top: 34px; background: var(--sheet); border: 3px solid var(--ink); border-radius: 9px; font-size: 22px; font-weight: 550; padding: 13px 14px; caret-color: var(--mark); }
	.row { display: flex; gap: 14px; align-items: center; padding: 11px 0; border-bottom: 2px solid var(--line); cursor: pointer; font-size: 15.5px; line-height: 1.35; }
	.row b { display: block; font-size: 18px; font-weight: 800; }
	.row input { appearance: none; width: 28px; height: 28px; flex: none; border: 2.5px solid var(--ink); border-radius: 7px; cursor: pointer; }
	.row input:checked { border-color: var(--mark); background: var(--mark) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='4'%3E%3Cpath d='M5 12l5 5 9-11'/%3E%3C/svg%3E") center / 20px no-repeat; }
	@keyframes pop { from { transform: scale(0.6); opacity: 0; } }
</style>
