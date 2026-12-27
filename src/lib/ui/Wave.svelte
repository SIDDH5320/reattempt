<script lang="ts">
	/** A liquid edge between two colour areas. `to` is the colour that starts below it. */
	let { to = 'pale' }: { to?: 'pale' | 'theme' } = $props();
</script>

<div class={['wave', { theme: to === 'theme' }]} aria-hidden="true">
	<svg viewBox="0 0 2400 60" preserveAspectRatio="none"><path d="M0 60V30Q150 0 300 30T600 30T900 30T1200 30T1500 30T1800 30T2100 30T2400 30V60Z" /></svg>
</div>

<style>
	.wave { position: relative; z-index: 3; height: 46px; margin: -45px 0 -1px; overflow: hidden; pointer-events: none; }
	svg { display: block; width: max(200%, 1600px); height: 100%; fill: var(--paper); animation: flow 14s linear infinite; }
	.theme { margin-bottom: -2px; background: linear-gradient(to top, var(--bg) 3px, transparent 3px); }
	.theme svg { fill: var(--bg); animation-direction: reverse; }
	@keyframes flow { to { transform: translateX(-50%); } }
</style>
