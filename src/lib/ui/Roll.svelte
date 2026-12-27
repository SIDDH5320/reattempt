<script lang="ts">
	/** A number or price that rolls when it changes. Only the old and the new value are shown, nothing in between. */
	let { value }: { value: string | number } = $props();
	const roll = (_: Element, { from }: { from: number }) => ({
		duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 420,
		easing: (t: number) => 1 - (1 - t) ** 4,
		css: (_t: number, u: number) => `transform: translateY(${from * u}%)`
	});
</script>

<span class="roll">{#key value}<span in:roll={{ from: 115 }} out:roll={{ from: -115 }}>{value}</span>{/key}</span>

<style>
	.roll { display: inline-grid; overflow: hidden; padding: 0.06em 0.06em 0.06em 0; margin: -0.06em -0.06em -0.06em 0; }
	.roll > span { grid-area: 1 / 1; }
</style>
