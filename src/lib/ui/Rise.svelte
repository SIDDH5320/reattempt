<script lang="ts">
	import { seen } from './seen.js';
	/** Big words that rise from behind a mask, one after the other, when they come on screen. Put it inside a heading. */
	let { text }: { text: string } = $props();
	let wait = $state(false);
	const hide = (el: Element) => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < innerHeight) return;
		wait = true;
		return seen(() => (wait = false), 0.2)(el);
	};
</script>

<span class={['rise', { wait }]} {@attach hide}>{#each text.split(' ') as w, i (i)}<span class="mask"><span style="--i:{i}">{w}</span></span>{' '}{/each}</span>

<style>
	.rise { display: block; }
	.mask { display: inline-block; overflow: hidden; vertical-align: bottom; padding: 0.06em 0.05em 0.16em 0; margin: -0.06em -0.05em -0.16em 0; }
	.mask > span { display: inline-block; transition: transform 0.7s calc(var(--i) * 70ms) var(--ease); }
	.wait .mask > span { transform: translateY(125%); transition: none; }
</style>
