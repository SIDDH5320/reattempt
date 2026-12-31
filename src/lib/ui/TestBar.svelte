<script lang="ts">
	import type { Snippet } from 'svelte';
	/** Pause and Quit, the same on every test. A round clock can sit between them. `hidden` keeps their place. */
	let { onpause, onquit, hidden = false, children }: { onpause?: () => void; onquit: () => void; hidden?: boolean; children?: Snippet } = $props();
</script>

<div class="bar">
	<div class={{ hidden }}>{#if onpause}<button type="button" onclick={onpause}><svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><path d="M0 0h4v14H0zM8 0h4v14H8z" /></svg>Pause</button>{/if}</div>
	{@render children?.()}
	<div class={["end", { hidden }]}><button type="button" onclick={onquit}><svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M1.5 1.5l10 10M11.5 1.5l-10 10" /></svg>Quit</button></div>
</div>

<style>
	.bar { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; }
	.bar > div { flex: 1; }
	.end { display: flex; justify-content: flex-end; }
	.hidden { visibility: hidden; }
	button { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding-inline: 2px; font-weight: 750; font-size: 16px; }
	button:hover { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2.5px; }
</style>
