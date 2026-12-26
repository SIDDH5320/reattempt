<script lang="ts">
	/** A straight answer sheet: the word, the student's line, and the stamp if it was marked. */
	let { word, note = '', line, mark = '', stamp = '', animate = false }: {
		word: string; note?: string; line: string; mark?: string; stamp?: string; animate?: boolean;
	} = $props();
	const at = $derived(mark ? line.indexOf(mark) : -1);
</script>

<div class={["paper", { animate, stamped: !!stamp }]}>
	<div class="top"><span>{word}</span><span>{note}</span></div>
	<p class="hand">{#if at >= 0}{line.slice(0, at)}<span class="mark">{mark}<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M1 6Q25 1 52 5T99 4" pathLength="1" /></svg></span>{line.slice(at + mark.length)}{:else}{line}{/if}</p>
	{#if stamp}<span class="stamp">{stamp}</span>{/if}
</div>

<style>
	.paper { position: relative; background: var(--card); color: var(--card-tx); border-radius: 7px; padding: 14px 20px 18px; box-shadow: 0 22px 34px -14px var(--shade); text-align: left; }
	.stamped { padding-bottom: 62px; }
	.top { display: flex; justify-content: space-between; gap: 12px; font-weight: 700; font-size: 14px; }
	p { font-size: clamp(19px, 5.2vw, 23px); line-height: 1.5; margin-top: 5px; overflow-wrap: anywhere; }
	.mark { position: relative; white-space: nowrap; }
	.mark svg { position: absolute; left: 0; bottom: -4px; width: 100%; height: 9px; overflow: visible; }
	.mark path { fill: none; stroke: var(--mark); stroke-width: 3.5; stroke-linecap: round; vector-effect: non-scaling-stroke; }
	.stamp { position: absolute; right: 16px; bottom: 14px; border: 3.5px solid var(--mark); color: var(--mark); border-radius: 6px; padding: 7px 11px 5px; font-weight: 900; font-size: 23px; line-height: 1; text-transform: uppercase; transform: rotate(-5deg); }
	.animate .mark path { stroke-dasharray: 1; animation: draw 0.4s 1.9s both var(--ease); vector-effect: none; }
	.animate .stamp { animation: stamp 0.22s 2.3s both ease-in; }
	@keyframes draw { from { stroke-dashoffset: 1; opacity: 0; } 1% { opacity: 1; } to { stroke-dashoffset: 0; } }
	@keyframes stamp { from { transform: rotate(-5deg) scale(2.8); opacity: 0; } to { transform: rotate(-5deg); opacity: 1; } }
</style>
