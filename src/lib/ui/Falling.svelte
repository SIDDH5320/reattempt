<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	/**
	 * Something light falls behind a section: sparks, snow, leaves or petals (--fall and --flake in app.css).
	 * The layers belong to the screen and the section only cuts them out, so they fall straight through the whole page.
	 * Put it first in a positioned section, and give the content `relative` so it stays in front. Never use it during a test.
	 */
	let { top = 0 }: { top?: number } = $props();
	let on = $state(false);
	/** Every section starts at the same point of the fall, so nothing jumps at an edge. */
	let since = $state(0);
	const watch: Attachment = (el) => {
		const eye = new IntersectionObserver(([e]) => {
			if (e.isIntersecting && !on) since = performance.now();
			on = e.isIntersecting;
		});
		eye.observe(el);
		return () => eye.disconnect();
	};
</script>

<div class="cut" style:top="{-top}px" aria-hidden="true" {@attach watch}>
	{#if on}<div class="sky" style:--since="{-since}ms"><i></i><i></i><i></i></div>{/if}
</div>

<style>
	.cut { position: absolute; inset: 0; clip-path: inset(0); pointer-events: none; }
	.sky { position: fixed; inset: 0; overflow: hidden; }
	/* Three sheets of flakes: far, middle and near. Only the sheets move, which is light work for a phone. */
	i { --h: calc(var(--w) * 1.4); position: absolute; left: -40px; right: -40px; top: calc(var(--h) * -1); bottom: 0; background: var(--fall); opacity: var(--see);
		-webkit-mask: var(--flake) var(--x) 0 / var(--w) var(--h); mask: var(--flake) var(--x) 0 / var(--w) var(--h);
		animation: fall var(--fast) linear var(--since) infinite, sway var(--slow) ease-in-out var(--since) infinite alternate; }
	i:nth-child(1) { --w: 250px; --x: 0; --see: 0.4; --fast: 22s; --slow: 5s; }
	i:nth-child(2) { --w: 390px; --x: 130px; --see: 0.6; --fast: 24s; --slow: 7s; }
	i:nth-child(3) { --w: 620px; --x: 70px; --see: 0.8; --fast: 27s; --slow: 6s; }
	@keyframes fall { to { transform: translateY(var(--h)); } }
	@keyframes sway { from { translate: -22px; } to { translate: 22px; } }
	@media (prefers-reduced-motion: reduce) { .cut { display: none; } }
</style>
