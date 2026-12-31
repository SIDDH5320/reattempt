<script lang="ts">
	import { currentTheme, loadPictures, setTheme, themes, type ThemeId } from '#lib/theme/index.js';
	let sheet: HTMLDialogElement;
	let chosen = $state<ThemeId>('orange');
	const open = () => {
		chosen = currentTheme();
		sheet.showModal();
		loadPictures();
	};
</script>

<button class="open" type="button" onclick={open}><i></i><span class="sr-only sm:not-sr-only">Theme</span></button>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog bind:this={sheet} aria-label="Choose your theme" onclick={(e) => e.target === sheet && sheet.close()}>
	<div class="in">
		<div class="top"><b>Choose your theme</b><button type="button" onclick={() => sheet.close()}>Done</button></div>
		<fieldset>
			<legend class="sr-only">Theme</legend>
			{#each themes as t (t.id)}
				<label>
					<input type="radio" name="theme" value={t.id} bind:group={chosen} onchange={() => setTheme(t.id)} />
					<i style="background:conic-gradient({t.b} 0 33%,{t.a} 0 62%,{t.bg} 0)"></i>{t.name}
				</label>
			{/each}
		</fieldset>
	</div>
</dialog>

<style>
	.open { position: relative; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 650; min-width: 44px; min-height: 44px; margin-right: -12px; }
	@media (min-width: 640px) { .open { margin-right: 0; } }
	.open i { width: 20px; height: 20px; border-radius: 50%; border: 2px solid currentColor; background: conic-gradient(currentColor 0 33%, var(--big) 0 66%, var(--accent) 0); }
	dialog { margin: auto auto 0; width: 100%; max-width: 520px; border-radius: 20px 20px 0 0; background: #fffaf2; color: #241015; box-shadow: 0 -14px 40px #0004; }
	dialog[open] { animation: up 0.45s var(--ease); }
	dialog::backdrop { background: #0005; }
	.in { padding: 18px 18px 26px; }
	.top { display: flex; justify-content: space-between; align-items: center; font-size: 19px; }
	.top b { font-weight: 850; }
	.top button { font-size: 16px; font-weight: 700; min-height: 44px; padding-inline: 8px; text-decoration: underline; text-underline-offset: 4px; }
	fieldset { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; }
	label { display: flex; align-items: center; gap: 11px; min-height: 74px; padding: 8px 12px; border-radius: 11px; border: 2.5px solid #e9dfd0; font-weight: 700; font-size: 15.5px; line-height: 1.2; cursor: pointer; }
	label:has(:checked) { border-color: #241015; }
	label:has(:focus-visible) { outline: 3px solid #241015; outline-offset: 2px; }
	label i { width: 36px; height: 36px; border-radius: 50%; flex: none; }
	input { position: absolute; opacity: 0; pointer-events: none; }
	@media (min-width: 700px) { dialog { margin: auto; border-radius: 20px; } }
	@keyframes up { from { transform: translateY(60%); opacity: 0; } }
</style>
