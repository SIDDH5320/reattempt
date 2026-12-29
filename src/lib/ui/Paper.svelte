<script lang="ts">
	import { onMount } from 'svelte';
	import { ink, slam as play } from './stamp.js';
	/**
	 * A straight answer sheet: the prompt, the student's line, and the stamp if it was marked.
	 * `mark` underlines a phrase. `weak` underlines words by number; with `onpick` the student taps them.
	 * `animate` is the slow entrance on the landing page. `slam` plays the full stamp when the paper appears.
	 * `deal` is a delay in ms: the paper slides in, then gets a quick stamp. For many papers at once.
	 */
	let { word, note = '', line, mark = '', weak = [], onpick, stamp = '', animate = false, slam = false, dim = false, deal = -1 }: {
		word: string; note?: string; line: string; mark?: string; weak?: number[]; onpick?: (word: number) => void;
		stamp?: string; animate?: boolean; slam?: boolean; dim?: boolean; deal?: number;
	} = $props();
	const at = $derived(mark ? line.indexOf(mark) : -1);
	const words = $derived(line.split(/\s+/).filter(Boolean));
	let sheet: HTMLElement;
	onMount(() => (slam && stamp ? play(sheet) : undefined));
</script>

{#snippet under(text: string)}<span class="mark">{text}<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M1 6Q25 1 52 5T99 4" pathLength="1" /></svg></span>{/snippet}

<div bind:this={sheet} class={["paper", { animate, slam, dim, deal: deal >= 0, stamped: !!stamp }]} style:--d="{deal}ms">
	<div class="top"><span>{word}</span><span>{note}</span></div>
	{#if onpick}
		<p class="hand pick">{#each words as w, i (i)}<button type="button" aria-pressed={weak.includes(i)} onclick={() => onpick(i)}>{#if weak.includes(i)}{@render under(w)}{:else}{w}{/if}</button>{' '}{/each}</p>
	{:else if weak.length}
		<p class="hand">{#each words as w, i (i)}{#if weak.includes(i)}{@render under(w)}{:else}{w}{/if}{' '}{/each}</p>
	{:else}
		<p class="hand">{#if at >= 0}{line.slice(0, at)}{@render under(mark)}{line.slice(at + mark.length)}{:else}{line}{/if}</p>
	{/if}
	{#if stamp}<span class="stamp">{stamp}{#if slam}<i class="trail" aria-hidden="true">{stamp}</i><i class="spread"></i>{#each ink as [, , size], i (i)}<i class="ink" style="width:{size}px;height:{size}px;margin:{-size / 2}px"></i>{/each}{/if}</span>{/if}
</div>

<style>
	.paper { position: relative; background: var(--card); color: var(--card-tx); border-radius: 7px; padding: 14px 20px 18px; box-shadow: 0 22px 34px -14px var(--shade); text-align: left; }
	.stamped { padding-bottom: 62px; }
	.dim { opacity: 0.72; }
	.top { display: flex; justify-content: space-between; gap: 12px; font-weight: 700; font-size: 14px; }
	p { font-size: clamp(17px, 4.6vw, 23px); line-height: 1.5; margin-top: 5px; overflow-wrap: anywhere; white-space: pre-line; }
	.pick { white-space: normal; margin-inline: -4px; }
	.pick button { font: inherit; min-height: 44px; padding: 4px; border-radius: 6px; max-width: 100%; }
	.mark { position: relative; white-space: nowrap; }
	.mark svg { position: absolute; left: 0; bottom: -4px; width: 100%; height: 9px; overflow: visible; }
	.mark path { fill: none; stroke: var(--mark); stroke-width: 3.5; stroke-linecap: round; vector-effect: non-scaling-stroke; }
	.pick path { stroke-dasharray: 1; vector-effect: none; animation: draw var(--t-small) var(--ease); }
	.slam .mark path { stroke-dasharray: 1; vector-effect: none; }
	.stamp { position: absolute; right: 16px; bottom: 14px; border: 3.5px solid var(--mark); color: var(--mark); border-radius: 6px; padding: 7px 11px 5px; font-weight: 900; font-size: 23px; line-height: 1; text-transform: uppercase; transform-origin: 100% 60%; }
	.stamp i { position: absolute; opacity: 0; font-style: normal; pointer-events: none; }
	.trail { inset: -3.5px; border: 3.5px solid var(--mark); border-radius: 6px; padding: 7px 11px 5px; }
	.spread { inset: -3.5px; background: var(--mark); border-radius: 8px; }
	.ink { left: 50%; top: 50%; background: var(--mark); border-radius: 50%; }
	.animate .mark path { stroke-dasharray: 1; animation: draw 0.4s 1.9s both var(--ease); vector-effect: none; }
	.animate .stamp { animation: stamp 0.22s 2.3s both ease-in; transform-origin: center; }
	.deal { animation: deal var(--t-move) var(--d) both var(--ease); }
	.deal .stamp { animation: stamp 0.2s calc(var(--d) + 500ms) both ease-in; }
	@keyframes deal { from { opacity: 0; transform: translateY(24px); } }
	@keyframes draw { from { stroke-dashoffset: 1; opacity: 0; } 1% { opacity: 1; } to { stroke-dashoffset: 0; } }
	@keyframes stamp { from { transform: scale(2.8); opacity: 0; } }
	/* Phones: smaller type. */
	@media (max-width: 699px) {
		.top { font-size: 13px; }
		.stamp { font-size: 19px; }
	}
</style>
