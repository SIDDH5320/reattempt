<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	/**
	 * Something light falls behind a section: feathers, snow, leaves or rain (--flake in app.css). Faded, so the words stay first.
	 * The flakes belong to the screen and the section only cuts them out, so they fall straight through the whole page.
	 * Put it first in a positioned section, and give the content `relative` so it stays in front. Never use it during a test.
	 * Keep it to a few small moving pictures. One moving sheet as big as the screen made phones lag.
	 */
	let { top = 0 }: { top?: number } = $props();
	/** From the left in %, size in px, seconds to fall, seconds already fallen. Phones show the first ten. */
	const flakes = [
		[6, 26, 19, 3], [84, 34, 16, 9], [38, 20, 23, 14], [63, 28, 18, 1], [20, 36, 15, 11], [93, 20, 22, 17], [50, 32, 17, 6], [74, 18, 25, 20], [12, 18, 24, 8], [30, 24, 20, 18],
		[57, 22, 21, 11], [79, 30, 17, 14], [25, 28, 18, 5], [45, 18, 24, 21], [68, 36, 15, 4], [2, 30, 17, 13], [89, 24, 20, 2], [34, 34, 16, 0]
	];
	let on = $state(false);
	/** Every section starts at the same point of the fall, so nothing jumps at an edge. */
	let since = $state(0);
	const watch: Attachment = (el) => {
		const eye = new IntersectionObserver(([e]) => {
			if (e.isIntersecting && !on) since = performance.now() / 1000;
			on = e.isIntersecting;
		});
		eye.observe(el);
		return () => eye.disconnect();
	};
</script>

<div class="cut" style:top="{-top}px" aria-hidden="true" {@attach watch}>
	{#if on}
		<div class="sky">
			{#each flakes as [x, size, time, gone], i (i)}<i style="left:{x}%;--s:{size}px;--t:{time}s;--d:{-since - gone}s"><b></b></i>{/each}
		</div>
	{/if}
</div>

<style>
	.cut { position: absolute; inset: 0; clip-path: inset(0); pointer-events: none; }
	.sky { position: fixed; inset: 0; overflow: hidden; }
	i { position: absolute; top: -60px; animation: fall var(--t) linear var(--d) infinite; }
	b { display: block; width: var(--s); height: calc(var(--s) * 1.4); background: var(--flake) center / contain no-repeat; opacity: 0.34; animation: sway calc(var(--t) / 5) ease-in-out var(--d) infinite alternate; }
	i:nth-child(n + 11) { display: none; }
	@media (min-width: 1000px) { i:nth-child(n + 11) { display: block; } }
	/* Rain falls straight and faster. */
	:global([data-theme='violet']) i { animation-duration: calc(var(--t) / 5); }
	:global([data-theme='violet']) b { animation: none; }
	@keyframes fall { to { transform: translateY(calc(100vh + 120px)); } }
	@keyframes sway { from { transform: translateX(-16px) rotate(-14deg); } to { transform: translateX(16px) rotate(14deg); } }
	@media (prefers-reduced-motion: reduce) { .cut { display: none; } }
</style>
