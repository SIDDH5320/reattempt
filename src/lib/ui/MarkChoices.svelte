<script lang="ts">
	import { KEEP, type Mark } from '#lib/config/labels.js';
	/** One choice only: what went wrong, or keep the answer. */
	let { marks, keep, choice = $bindable('') }: { marks: Mark[]; keep: string; choice?: string } = $props();
</script>

<fieldset>
	<legend class="sr-only">Mark your answer</legend>
	{#each marks as m, i (m.id)}
		<label style="--i:{i}"><input type="radio" name="mark" value={m.id} bind:group={choice} /><b>{m.name}</b><span>{m.ask}</span></label>
	{/each}
	<label class="keep" style="--i:{marks.length}"><input type="radio" name="mark" value={KEEP} bind:group={choice} /><b>Nothing, I would keep it</b><span>{keep}</span></label>
</fieldset>

<style>
	fieldset { display: grid; gap: 8px; }
	label { position: relative; display: block; padding: 9px 14px 10px; border: 2.5px solid var(--line); border-radius: 9px; background: var(--sheet); font-size: 15.5px; line-height: 1.3; cursor: pointer; transition: border-color var(--t-tap), transform var(--t-tap); animation: up var(--t-move) calc(var(--i) * 40ms) backwards var(--ease); }
	input { position: absolute; opacity: 0; pointer-events: none; }
	b { display: block; font-weight: 900; font-size: 18px; letter-spacing: -0.01em; }
	label:active { transform: scale(0.98); }
	label:has(:checked) { border-color: var(--mark); box-shadow: inset 0 0 0 1.5px var(--mark); }
	label:has(:checked) b { color: var(--mark); }
	.keep:has(:checked) { border-color: var(--ink); box-shadow: inset 0 0 0 1.5px var(--ink); }
	.keep:has(:checked) b { color: var(--ink); }
	label:has(:focus-visible) { outline: 3px solid var(--ink); outline-offset: 2px; }
	@keyframes up { from { opacity: 0; transform: translateY(16px); } }
	/* Phones: smaller type. */
	@media (max-width: 699px) {
		label { font-size: 14.5px; }
		b { font-size: 16.5px; }
	}
</style>
