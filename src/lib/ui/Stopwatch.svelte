<script lang="ts">
	import { onMount } from 'svelte';
	let { seconds = 15 }: { seconds?: number } = $props();
	// svelte-ignore state_referenced_locally
	let s = $state(seconds);
	const id = $props.id();

	// Lay the flat dial onto the tilted face of the rendered stopwatch.
	const B = 880, S = 1000;
	const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = [[0.305159, 0.2204908], [0.8096662, 0.3177261], [0.738323, 0.8301238], [0.2190429, 0.7543455]].map((p) => [p[0] * B, p[1] * B]);
	const ax = x1 - x2, bx = x3 - x2, cx = x0 - x1 + x2 - x3, ay = y1 - y2, by = y3 - y2, cy = y0 - y1 + y2 - y3;
	const D = ax * by - bx * ay, g = (cx * by - bx * cy) / D, h = (ax * cy - cx * ay) / D;
	const n = (v: number) => v.toPrecision(7);
	const m = `matrix3d(${n((x1 - x0 + g * x1) / S)},${n((y1 - y0 + g * y1) / S)},0,${n(g / S)},${n((x3 - x0 + h * x3) / S)},${n((y3 - y0 + h * y3) / S)},0,${n(h / S)},0,0,1,0,${n(x0)},${n(y0)},0,1)`;

	const pt = (r: number, at: number) => `${(500 + r * Math.sin((at * Math.PI) / 30)).toFixed(1)} ${(500 - r * Math.cos((at * Math.PI) / 30)).toFixed(1)}`;
	const wedge = (r: number, at: number) => `M500 500V${500 - r}A${r} ${r} 0 ${at > 30 ? 1 : 0} 1 ${pt(r, at)}Z`;
	const ticks = Array.from({ length: 60 }, (_, i) => i);

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let raf = 0;
		const start = performance.now() + 700;
		const step = (now: number) => {
			const p = Math.min(1, Math.max(0, (now - start) / 1700));
			s = Math.max(0.01, seconds * (1 - (1 - p) ** 3));
			if (p < 1) raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);
		return () => cancelAnimationFrame(raf);
	});
</script>

{#snippet face(colour: string)}
	<g stroke={colour} fill={colour}>
		{#each ticks as i (i)}<line x1="500" y1="36" x2="500" y2={i % 5 ? 62 : 92} stroke-width={i % 5 ? 5 : 13} transform="rotate({i * 6} 500 500)" />{/each}
		{#each ticks.filter((i) => i % 5 === 0) as i (i)}
			<text x={pt(345, i).split(' ')[0]} y={+pt(345, i).split(' ')[1] + 36} stroke="none">{i || 60}</text>
		{/each}
	</g>
{/snippet}

<div class="watch" aria-hidden="true">
	<div class="body"></div>
	<svg viewBox="0 0 1000 1000" style:transform={m}>
		<defs>
			<clipPath id="{id}k"><path d={wedge(492, s)} /></clipPath>
			<radialGradient id="{id}v"><stop offset=".86" stop-opacity="0" /><stop offset="1" stop-opacity=".32" /></radialGradient>
		</defs>
		<circle cx="500" cy="500" r="492" fill="var(--dial)" />
		{@render face('var(--dial-ink)')}
		<path d={wedge(478, s)} fill="var(--wedge)" />
		<g clip-path="url(#{id}k)">{@render face('var(--wedge-ink)')}</g>
		<rect x="488" y="44" width="24" height="520" rx="6" fill="var(--hand)" transform="rotate({s * 6} 500 500)" />
		<circle cx="500" cy="500" r="48" fill="var(--hand)" />
		<circle cx="500" cy="500" r="492" fill="url(#{id}v)" />
	</svg>
</div>

<style>
	.watch { position: relative; width: 880px; height: 880px; }
	.body { position: absolute; inset: 0; background: var(--watch) center / 100% 100% no-repeat; filter: drop-shadow(0 40px 34px var(--shade)); }
	svg { position: absolute; left: 0; top: 0; width: 1000px; height: 1000px; transform-origin: 0 0; }
	text { font-weight: 800; font-stretch: 88%; font-size: 104px; text-anchor: middle; }
</style>
