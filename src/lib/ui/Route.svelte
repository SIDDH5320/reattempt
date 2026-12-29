<script lang="ts">
	/** A map route with one stop for each part. `at` is the stop the student is on. `grow` is the name that becomes the next big heading. It draws itself once. */
	let { stops, at = -1, grow = -1 }: { stops: { name: string; note?: string }[]; at?: number; grow?: number } = $props();
</script>

<ol style="--n:{stops.length}">
	{#each stops as s, i (s.name)}
		<li class={{ gone: i < at, now: i === at }} aria-current={i === at ? 'step' : undefined} style="--i:{i}"><b style:view-transition-name={i === grow ? 'round' : undefined}>{s.name}</b>{#if s.note}<span>{s.note}</span>{/if}</li>
	{/each}
</ol>

<style>
	li span { padding-right: 8px; }
	ol { display: grid; grid-template-columns: repeat(var(--n), 1fr); }
	li { position: relative; padding-top: 34px; line-height: 1.25; }
	li::before { content: ''; position: absolute; left: 0; top: 4px; width: 20px; height: 20px; border-radius: 50%; border: 3px solid currentColor; box-sizing: border-box; animation: dot var(--t-small) calc(var(--i) * 180ms) backwards var(--pop); }
	li:not(:last-child)::after { content: ''; position: absolute; left: 24px; right: 4px; top: 12.5px; height: 3px; background: repeating-linear-gradient(90deg, currentColor 0 9px, transparent 9px 15px); animation: line 260ms calc(var(--i) * 180ms + 80ms) backwards var(--soft); }
	li:is(.gone, .now)::before { background: currentColor; }
	li.gone:not(:last-child)::after { background: currentColor; }
	b { display: block; font-weight: 900; font-size: 18px; }
	span { font-size: 15px; }
	@keyframes dot { from { transform: scale(0); } }
	@keyframes line { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
	/* Phones: smaller type. */
	@media (max-width: 699px) {
		b { font-size: 16px; }
		span { font-size: 14px; }
	}
</style>
