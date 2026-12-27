<script lang="ts">
	import { onMount } from 'svelte';
	import { shown } from '#lib/test-engine/countdown.js';
	import { flow, liquid } from './liquid.js';
	let { left, total, size = 104 }: { left: number; total: number; size?: number } = $props();

	const id = $props.id();
	let box: SVGSVGElement;
	let t = $state(0);
	onMount(() => flow(box, (now) => {
		// An empty or full clock has a flat surface, so there is nothing to move.
		if (left > 0 && left < total) t = now;
	}));

	const wave = $derived(liquid(1 - left / total, t));
	/** The last five seconds turn red. No flashing. */
	const low = $derived(left <= 5 && total > 5);
</script>

<svg bind:this={box} class={{ low, over: left <= 0 }} viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="{shown(left)} seconds left">
	<clipPath {id}><circle cx="50" cy="50" r="46" /></clipPath>
	<circle cx="50" cy="50" r="46" fill="var(--line)" />
	<path d={wave} clip-path="url(#{id})" />
	<circle cx="50" cy="50" r="48.5" fill="none" stroke="var(--ink)" stroke-width="2.4" />
	<text x="50" y="63" text-anchor="middle">{shown(left)}</text>
</svg>

<style>
	/* Its own layer, so a moving surface does not repaint the page around it. */
	svg { will-change: transform; }
	path { fill: var(--accent); transition: fill var(--t-move) var(--soft); }
	text { font-weight: 900; font-size: 38px; letter-spacing: -0.03em; font-feature-settings: 'tnum'; fill: var(--accent-ink); }
	.low path { fill: var(--low); }
	.low text { fill: var(--low-ink); }
	.over { animation: squeeze 0.32s var(--ease); }
	@keyframes squeeze { 30% { transform: scale(0.9); } }
</style>
