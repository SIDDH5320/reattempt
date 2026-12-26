<script lang="ts">
	import { onMount } from 'svelte';
	import { shown } from '#lib/test-engine/countdown.js';
	let { left, total, size = 104 }: { left: number; total: number; size?: number } = $props();

	const id = $props.id();
	let box: SVGSVGElement;
	let t = $state(0);

	// The colour drains like liquid. The wave stops when off screen or when the phone asks for less motion.
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let raf = 0;
		const tick = (now: number) => {
			t = now / 1000;
			raf = requestAnimationFrame(tick);
		};
		const seen = new IntersectionObserver(([e]) => {
			cancelAnimationFrame(raf);
			if (e.isIntersecting) raf = requestAnimationFrame(tick);
		});
		seen.observe(box);
		return () => (cancelAnimationFrame(raf), seen.disconnect());
	});

	const wave = $derived.by(() => {
		const empty = 1 - left / total;
		const y = 100 * empty;
		const a = empty <= 0 ? 0 : 5 * Math.min(1, empty * 12);
		let d = 'M0 110';
		for (let x = 0; x <= 100; x += 4) d += `L${x} ${(y + a * (Math.sin(x / 13 + t * 4.6) * 0.8 + Math.sin(x / 7 - t * 3.4) * 0.3)).toFixed(1)}`;
		return d + 'L100 110Z';
	});
</script>

<svg bind:this={box} viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="{shown(left)} seconds left">
	<clipPath {id}><circle cx="50" cy="50" r="46" /></clipPath>
	<circle cx="50" cy="50" r="46" fill="var(--line)" />
	<path d={wave} fill="var(--accent)" clip-path="url(#{id})" />
	<circle cx="50" cy="50" r="48.5" fill="none" stroke="var(--ink)" stroke-width="2.4" />
	<text x="50" y="63" text-anchor="middle" fill="var(--accent-ink)">{shown(left)}</text>
</svg>

<style>
	text { font-weight: 900; font-size: 38px; letter-spacing: -0.03em; font-feature-settings: 'tnum'; }
</style>
