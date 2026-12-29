<script lang="ts">
	import { onMount } from 'svelte';
	import { minutes } from '#lib/test-engine/countdown.js';
	import { flow, liquid } from './liquid.js';
	/** The wide clock for tests that run for minutes. */
	let { left, total, label }: { left: number; total: number; label: string } = $props();

	let box: HTMLElement;
	let t = $state(0);
	onMount(() => flow(box, (now) => (t = now)));
	const low = $derived(left <= Math.min(30, total * 0.15));
</script>

<div bind:this={box} class={["bar", { low }]} role="timer" aria-label="{minutes(left)} left, {label}">
	<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={liquid(1 - left / total, t / 2, 7)} /></svg>
	<b>{minutes(left)}</b><span>{label}</span>
</div>

<style>
	.bar { position: relative; display: flex; justify-content: space-between; align-items: center; height: 76px; padding-inline: 18px; border-radius: 12px; overflow: hidden; background: var(--line); color: var(--accent-ink); }
	svg { position: absolute; inset: 0; width: 100%; height: 100%; }
	path { fill: var(--accent); transition: fill var(--t-move) var(--soft); }
	b { position: relative; font-weight: 900; font-size: 42px; letter-spacing: -0.04em; line-height: 1; font-feature-settings: 'tnum'; }
	span { position: relative; font-weight: 700; font-size: 16px; }
	.low { color: var(--low-ink); }
	.low path { fill: var(--low); }
	/* Phones: smaller type. */
	@media (max-width: 699px) {
		b { font-size: 34px; }
		span { font-size: 15px; }
	}
</style>
