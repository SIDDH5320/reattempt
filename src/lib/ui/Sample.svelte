<script lang="ts">
	import { seen } from './seen.js';
	/** A small moving picture of how a test feels. It plays once when seen, and again on hover or when `again` changes. */
	let { name }: { name: string } = $props();
	let run = $state(0);
	const again = () => (run += 1);
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="box" onpointerenter={(e) => e.pointerType === 'mouse' && run && again()} {@attach seen(again, 0.6, 250)}>
	{#key run}
		<svg class={{ play: run }} viewBox="0 0 200 120" aria-hidden="true">
			{#if name === 'WAT'}
				<g class="words"><text x="100" y="58">River</text><text x="100" y="58">Team</text><text x="100" y="58">Night</text></g>
				<rect class="ground" x="30" y="84" width="140" height="8" rx="4" /><rect class="drain fill" x="30" y="84" width="140" height="8" rx="4" />
			{:else if name === 'SRT'}
				{#each [0, 1, 2, 3, 4] as i (i)}<rect class="ground" x="24" y={16 + i * 19} width="12" height="12" rx="3" /><path class="draw tick" style="--i:{i * 300}ms" pathLength="1" d="M26 {22 + i * 19}l4 4 8-9" /><rect class="grow" style="--i:{i * 300}ms" x="46" y={19 + i * 19} width={[126, 96, 118, 84, 108][i]} height="6" rx="3" />{/each}
			{:else if name === 'TAT'}
				<rect class="ground" x="42" y="10" width="116" height="100" rx="6" /><circle cx="82" cy="50" r="10" /><path d="M66 102V82q0-16 16-16t16 16v20z" /><circle cx="126" cy="66" r="7" /><path d="M114 102V88q0-11 12-11t12 11v14z" />
				<g class="cover"><rect class="sheet" x="42" y="10" width="116" height="100" rx="6" />{#each [0, 1, 2, 3] as i (i)}<rect class="grow" style="--i:{700 + i * 180}ms" x="56" y={28 + i * 18} width={[88, 74, 84, 46][i]} height="6" rx="3" />{/each}</g>
			{:else if name === 'SD'}
				{#each [0, 1, 2, 3, 4] as i (i)}<rect class="grow" style="--i:{i * 260}ms" x="30" y={12 + i * 21} width={[140, 122, 134, 104, 128][i]} height="12" rx="4" />{/each}
			{:else if name === 'PPDT'}
				<rect class="ground" x="30" y="10" width="140" height="100" rx="6" /><g class="haze"><circle cx="78" cy="52" r="13" /><path d="M58 104V84q0-18 20-18t20 18v20z" /><circle cx="130" cy="62" r="9" /><path d="M116 104V88q0-13 14-13t14 13v16z" /></g>
			{:else if name === 'GPE'}
				<circle class="ground" cx="78" cy="42" r="20" /><path class="ground" d="M112 74h38v28h-38z" /><path class="draw route" pathLength="1" d="M22 98C40 60 40 14 82 14s30 44 52 46 34-10 44-34" /><circle cx="22" cy="98" r="7" /><path class="drop" d="M178 26V4l16 7-16 7" />
			{:else if name === 'Lecturette'}
				<rect class="ground" x="20" y="54" width="160" height="14" rx="7" /><rect class="grow long" x="20" y="54" width="160" height="14" rx="7" /><path class="bell" d="M153 40v42" /><text class="note" x="153" y="32">2:30</text><text class="note" x="173" y="100">3:00</text>
			{:else}
				{#each [0, 1, 2, 3, 4, 5] as i (i)}<text class="ask" style="--i:{i * 170}ms" x={38 + (i % 3) * 62} y={i < 3 ? 52 : 104}>?</text>{/each}
			{/if}
		</svg>
	{/key}
</div>

<style>
	.box { contain: layout paint; }
	svg { display: block; width: 100%; height: auto; fill: var(--ink); will-change: transform; }
	text { font-weight: 900; font-size: 34px; letter-spacing: -0.03em; text-anchor: middle; }
	.ground { fill: var(--line); }
	.sheet { fill: var(--sheet); stroke: var(--ink); stroke-width: 3; }
	.fill, .long { fill: var(--accent); }
	.draw { fill: none; stroke: var(--ink); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; }
	.route { stroke: var(--accent); stroke-width: 6; }
	.tick { stroke: var(--mark); }
	.bell { fill: none; stroke: var(--mark); stroke-width: 4; }
	.note { font-size: 15px; }
	.ask { font-size: 48px; }
	.haze { filter: blur(3.5px); opacity: 0.62; }
	/* Without the animation every picture shows its last frame. */
	.words text:not(:last-child) { opacity: 0; }
	.drain { transform: scaleX(0.35); transform-origin: 30px 0; }
	.play .words text { animation: flash 1.2s both; }
	.play .words text:nth-child(2) { animation-delay: 1.2s; }
	.play .words text:nth-child(3) { animation: pop 0.35s 2.4s both var(--pop); transform-box: fill-box; transform-origin: center; }
	.play .drain { animation: drain 1.2s linear 3; }
	.play .grow { transform-box: fill-box; transform-origin: 0 50%; animation: grow 0.35s var(--i, 0ms) both var(--ease); }
	.play .long { animation-duration: 1.6s; animation-timing-function: linear; }
	.play .draw { animation: draw 0.3s calc(var(--i, 0ms) + 180ms) both var(--ease); }
	.play .route { animation: draw 1.6s both var(--soft); }
	.play .drop { animation: drop 0.4s 1.5s both var(--pop); }
	.play .cover { animation: cover 0.6s 0.5s both var(--ease); }
	.play .haze { animation: haze 1.2s both var(--soft); }
	.play .bell { animation: drop 0.3s 1.3s both var(--pop); }
	.play .ask { transform-box: fill-box; transform-origin: center; animation: pop 0.3s var(--i) both var(--pop); }
	@keyframes flash { 0% { opacity: 0; } 12%, 90% { opacity: 1; } 100% { opacity: 0; } }
	@keyframes drain { from { transform: none; } to { transform: scaleX(0.02); } }
	@keyframes grow { from { transform: scaleX(0); } }
	@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
	@keyframes drop { from { opacity: 0; transform: translateY(-14px); } }
	@keyframes cover { from { transform: translateX(170px); opacity: 0; } }
	@keyframes haze { from { opacity: 0; } }
	@keyframes pop { from { opacity: 0; transform: scale(0.5); } }
</style>
