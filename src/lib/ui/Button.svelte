<script lang="ts">
	import type { Snippet } from 'svelte';
	let { href, onclick, kind = 'solid', arrow = false, children }: {
		href?: string; onclick?: () => void; kind?: 'solid' | 'line'; arrow?: boolean; children: Snippet;
	} = $props();
</script>

{#snippet inside()}
	{@render children()}
	{#if arrow}<svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M0 7h17M11 1l6 6-6 6" /></svg>{/if}
{/snippet}

{#if href}
	<a class="btn {kind}" {href}>{@render inside()}</a>
{:else}
	<button class="btn {kind}" type="button" {onclick}>{@render inside()}</button>
{/if}

<style>
	.btn { display: inline-flex; align-items: center; justify-content: center; gap: 13px; min-height: 58px; padding: 10px 28px; border-radius: 9px; font-weight: 800; font-size: 18px; line-height: 1.2; text-align: center; transition: transform 0.35s var(--pop); }
	.solid { background: var(--btn); color: var(--btn-tx); }
	.line { border: 2.5px solid currentColor; }
	.btn svg { transition: transform 0.35s var(--pop); }
	.btn:hover svg { transform: translateX(5px); }
	.btn:active { transform: scale(0.95); }
	/* Phones: smaller type. */
	@media (max-width: 699px) {
		.btn { min-height: 52px; padding-inline: 24px; font-size: 16.5px; }
	}
</style>
