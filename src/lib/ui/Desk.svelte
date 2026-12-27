<script lang="ts">
	import { onDestroy } from 'svelte';
	import LiquidClock from './LiquidClock.svelte';
	import Paper from './Paper.svelte';
	import { trial } from '#lib/config/trial.js';
	import { seen } from './seen.js';
	/**
	 * One answer on the examiner's desk. Step 0: it is written while the clock runs out. Step 1: it is stamped.
	 * Step 2: a clean paper takes its place. On laptops one desk stays on screen and `step` changes with the scroll.
	 */
	let { step }: { step: number } = $props();
	const word = 'Rain', line = 'Rain is water falling from clouds.', total = trial.secondsPerWord;

	let on = $state(false);
	/** How much of the writing is done, 0 to 1. It starts complete, so the page reads well without script. */
	let done = $state(1);
	let raf = 0;
	const shows = $derived(step === 0 ? line.slice(0, Math.ceil(line.length * Math.min(1, done / 0.85))) : line);

	const start = () => {
		on = true;
		if (step !== 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const from = performance.now();
		const tick = (now: number) => {
			done = Math.min(1, Math.max(0, (now - from) / 3600));
			if (done < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
	};
	onDestroy(() => typeof cancelAnimationFrame === 'function' && cancelAnimationFrame(raf));
</script>

<div class="desk s{step}" {@attach seen(start, 0.4, 200)}>
	<div class="dial"><LiquidClock left={step ? 0 : on ? total * (1 - done) : total * 0.6} {total} size={150} /></div>
	<div class="one">
		{#key step > 0 && on}<Paper {word} note={step ? 'You marked this' : 'First try'} line={shows || '\u00a0'} mark={step ? 'is water' : ''} stamp={step ? 'Dictionary' : ''} slam={on} />{/key}
	</div>
	<div class="two" aria-hidden={step < 2}><Paper {word} note="Second try" line="Your line goes here" /><i></i></div>
</div>

<style>
	.desk { position: relative; height: 372px; }
	.dial, .one, .two { position: absolute; transition: transform 0.8s var(--ease), opacity 0.5s; }
	.dial { left: 0; top: 0; transform-origin: 0 0; }
	.one, .two { left: 0; right: 0; }
	.one { top: 176px; }
	.two { top: 196px; opacity: 0; transform: translateY(90px); }
	.s1 .dial { transform: scale(0.62); }
	.s1 .one { transform: translateY(-56px); }
	.s2 .dial { transform: scale(0.4); opacity: 0; }
	.s2 .one { transform: translateY(-176px) scale(0.94); opacity: 0.72; }
	.s2 .two { opacity: 1; transform: none; }
	@media (max-width: 999px) { .s0 { height: 276px; } .s1 { height: 244px; } .s2 { height: 252px; } .s2 .two { top: 146px; } }
	/* The pen waits for the student. */
	.two i { position: absolute; left: 15px; top: 46px; width: 3px; height: 26px; background: var(--mark); animation: blink 1.1s steps(2, jump-none) 6; }
	@keyframes blink { to { opacity: 0; } }
</style>
