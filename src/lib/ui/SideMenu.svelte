<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { menu } from '#lib/config/menu.js';
	import { site } from '#lib/config/site.js';
	/** Phones: the menu button and the menu that slides in from the left. A tap outside, the back button or Escape closes it. */
	let side: HTMLDialogElement;
</script>

{#snippet icon(d: string)}<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path {d} /></svg>{/snippet}

<button class="open" type="button" aria-haspopup="dialog" aria-label="Menu" onclick={() => side.showModal()}>{@render icon('M3.5 6.5h17M3.5 12h17M3.5 17.5h17')}</button>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog bind:this={side} aria-label="Menu" onclick={(e) => e.target === side && side.close()}>
	<div class="in">
		<div class="head"><b>{site.name}</b><button type="button" aria-label="Close the menu" onclick={() => side.close()}>{@render icon('M5.5 5.5l13 13M18.5 5.5l-13 13')}</button></div>
		<nav aria-label="Pages">
			{#each menu as l (l.id)}
				<a href={resolve(l.to)} aria-current={page.route.id === l.id ? 'page' : undefined} onclick={() => side.close()}>{@render icon(l.icon)}{l.name}</a>
			{/each}
		</nav>
		<div class="foot">
			<a href={resolve('privacy/')} onclick={() => side.close()}>Privacy</a>
			<a href={site.instagram} rel="noopener">Instagram</a>
			<a href={site.youtube} rel="noopener">YouTube</a>
		</div>
	</div>
</dialog>

<style>
	button { display: grid; place-items: center; width: 44px; height: 44px; }
	.open { margin-left: -10px; }
	dialog { position: fixed; inset: 0 auto 0 0; margin: 0; width: min(300px, 82vw); height: 100%; max-height: none; background: var(--sheet); color: var(--ink); overflow-y: auto; }
	dialog[open] { animation: slide var(--t-small) var(--ease); }
	dialog::backdrop { background: #0006; }
	.in { display: flex; flex-direction: column; min-height: 100%; padding: 8px 12px 16px; }
	.head { display: flex; align-items: center; justify-content: space-between; padding-left: 12px; margin-bottom: 8px; font-size: 20px; }
	.head b { font-weight: 900; letter-spacing: -0.02em; }
	nav { display: grid; gap: 4px; }
	nav a { display: flex; align-items: center; gap: 14px; min-height: 52px; padding: 6px 12px; border-radius: 11px; font-size: 18px; font-weight: 700; }
	nav a:active { background: var(--paper); }
	nav [aria-current] { background: var(--accent); color: var(--accent-ink); font-weight: 850; }
	.foot { display: flex; flex-wrap: wrap; gap: 0 20px; margin-top: auto; padding: 16px 12px 0; font-size: 15px; font-weight: 650; }
	.foot a { display: inline-flex; align-items: center; min-height: 44px; text-decoration: underline; text-underline-offset: 4px; }
	@keyframes slide { from { transform: translateX(-100%); } }
	@media (min-width: 1000px) { .open { display: none; } }
</style>
