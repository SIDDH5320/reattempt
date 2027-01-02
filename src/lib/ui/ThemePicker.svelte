<script lang="ts">
	import { currentTheme, loadPictures, setTheme, themes, type ThemeId } from '#lib/theme/index.js';
	/** A small pop-up under the button. Picking a theme closes it. So does a tap outside, the back button, Escape or a scroll. */
	let pop: HTMLDialogElement;
	let button: HTMLButtonElement;
	let chosen = $state<ThemeId>('orange');
	const close = () => pop.close();
	const open = () => {
		chosen = currentTheme();
		const at = button.getBoundingClientRect();
		pop.style.top = `${at.bottom + 6}px`;
		pop.style.right = `${Math.max(12, document.documentElement.clientWidth - at.right)}px`;
		pop.showModal();
		loadPictures();
		addEventListener('scroll', close, { once: true, passive: true });
	};
	const pick = (id: ThemeId) => {
		close();
		setTheme(id);
	};
</script>

<button bind:this={button} class="open" type="button" aria-haspopup="dialog" onclick={open}><i></i><span class="sr-only sm:not-sr-only">Theme</span></button>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog bind:this={pop} aria-label="Choose your theme" onclick={(e) => e.target === pop && close()} onclose={() => removeEventListener('scroll', close)}>
	<ul>
		{#each themes as t (t.id)}
			<li>
				<button type="button" aria-pressed={chosen === t.id} onclick={() => pick(t.id)}>
					<i style="background:conic-gradient({t.b} 0 33%,{t.a} 0 62%,{t.bg} 0)"></i>{t.name}
					{#if chosen === t.id}<svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="3.2" aria-hidden="true"><path d="M1 7l5 5L17 1" /></svg>{/if}
				</button>
			</li>
		{/each}
	</ul>
</dialog>

<style>
	.open { position: relative; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 650; min-width: 44px; min-height: 44px; margin-right: -12px; }
	@media (min-width: 640px) { .open { margin-right: 0; } }
	.open i { width: 20px; height: 20px; border-radius: 50%; border: 2px solid currentColor; background: conic-gradient(currentColor 0 33%, var(--big) 0 66%, var(--accent) 0); }
	dialog { position: fixed; inset: auto; margin: 0; width: 224px; border-radius: 16px; background: var(--sheet); color: var(--ink); box-shadow: 0 18px 44px var(--shade), 0 0 0 1.5px var(--line); }
	dialog[open] { animation: drop var(--t-small) var(--ease); }
	dialog::backdrop { background: transparent; }
	ul { padding: 8px; }
	li button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 52px; padding: 6px 12px; border-radius: 10px; font-weight: 700; font-size: 16px; text-align: left; }
	li button:is(:hover, [aria-pressed='true']) { background: var(--paper); }
	li i { width: 30px; height: 30px; border-radius: 50%; flex: none; box-shadow: 0 0 0 1.5px var(--line); }
	li svg { margin-left: auto; flex: none; }
	@keyframes drop { from { transform: translateY(-10px); opacity: 0; } }
</style>
