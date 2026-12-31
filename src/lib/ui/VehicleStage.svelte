<!-- The landing page vehicle: it drifts with the mouse, and shows its specs on hover, tap or keyboard. Place it inside a positioned box. -->
<script lang="ts">
	import { vehicles } from '#lib/config/vehicles.js';
	import { currentTheme, type ThemeId } from '#lib/theme/index.js';
	import Vehicle from './Vehicle.svelte';

	let stage: HTMLElement;
	let info = $state<HTMLElement>();
	let theme = $state<ThemeId>();
	let open = $state(false);
	/** Opened by a tap or a click, so it stays until it is closed. */
	let pinned = false;
	let timer: ReturnType<typeof setTimeout>;
	const v = $derived(theme && vehicles[theme]);

	$effect(() => {
		const read = () => (theme = currentTheme());
		read();
		const watch = new MutationObserver(read);
		watch.observe(document.documentElement, { attributeFilter: ['data-theme'] });
		return () => {
			watch.disconnect();
			clearTimeout(timer);
		};
	});

	const close = () => (open = pinned = false);
	const toggle = () => (pinned ? close() : (open = pinned = true));
	const enter = (e: PointerEvent) => {
		if (e.pointerType !== 'mouse') return;
		clearTimeout(timer);
		timer = setTimeout(() => (open = true), 90);
	};
	const leave = (e: PointerEvent) => {
		if (e.pointerType !== 'mouse') return;
		clearTimeout(timer);
		if (!pinned) timer = setTimeout(close, 220);
	};
	const drift = (e: PointerEvent) => {
		if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const box = stage.parentElement!;
		box.style.setProperty('--x', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
		box.style.setProperty('--y', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
	};
	const outside = (e: PointerEvent) => {
		const t = e.target as Element;
		if (open && !info?.contains(t) && !t.closest('.hit')) close();
	};
</script>

<svelte:window onpointermove={drift} onpointerdown={outside} onkeydown={(e) => e.key === 'Escape' && close()} />

<div class="ride" bind:this={stage}>
	<div class="arrive"><Vehicle /></div>
	{#if v}
		<!-- A bigger target for the mouse and finger. The labelled button below does the same job for keyboards and screen readers. -->
		<button class="hit" type="button" tabindex="-1" aria-hidden="true" style="left:{v.box[0]}%;top:{v.box[1]}%;width:{v.box[2]}%;height:{v.box[3]}%" onpointerenter={enter} onpointerleave={leave} onclick={toggle}></button>
	{/if}
</div>

{#if v}
	<div class={['info', { open }]} role="group" aria-label="About the vehicle" bind:this={info} onpointerenter={enter} onpointerleave={leave}>
		<button class="name" type="button" aria-expanded={open} aria-controls="vehicle-specs" onclick={toggle}><b>{v.name}</b><span>Specs</span><i aria-hidden="true"></i></button>
		<div id="vehicle-specs" hidden={!open}>
			<p>{v.about}</p>
			<dl>{#each v.specs as [label, value] (label)}<div><dt>{label}</dt><dd>{value}</dd></div>{/each}</dl>
			<a class="link" href={v.from} target="_blank" rel="noopener">Source: {v.source}</a>
		</div>
	</div>
{/if}

<style>
	.ride { position: absolute; left: 50%; top: 104px; width: 880px; height: 880px; margin-left: -440px; transform: scale(0.534); transform-origin: 50% 0; pointer-events: none; }
	.arrive { animation: arrive 0.9s 0.45s both var(--ease); }
	.hit { position: absolute; pointer-events: auto; }
	@keyframes arrive { from { transform: translate(45%, -45%) scale(0.5); opacity: 0; } 40% { opacity: 1; } }

	.info { position: absolute; z-index: 5; right: 16px; top: calc(clamp(576px, 100svh - var(--tabs), 800px) - 404px); border-radius: 9px; background: var(--btn); color: var(--btn-tx); }
	.info.open { width: calc(100% - 32px); max-width: 420px; background: var(--card); color: var(--card-tx); box-shadow: 0 18px 40px var(--shade); }
	.name { display: flex; align-items: center; gap: 9px; width: 100%; min-height: 44px; padding: 0 14px; font-size: 16px; text-align: left; }
	.name b { font-weight: 850; }
	.name span { font-size: 14px; }
	.open .name { font-size: 21px; }
	.open .name span { display: none; }
	.name i { position: relative; width: 13px; height: 13px; margin-left: auto; }
	.name i::before, .name i::after { content: ''; position: absolute; inset: 5.25px 0; background: currentColor; }
	.name i::after { transform: rotate(90deg); }
	.open .name i::after { display: none; }
	#vehicle-specs { padding: 0 14px 6px; font-size: 14.5px; line-height: 1.35; animation: show 0.3s both var(--ease); }
	dl { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; margin-top: 10px; }
	dt { font-size: 13px; }
	dd { font-size: 16px; line-height: 1.15; font-weight: 850; }
	.link { display: inline-flex; align-items: center; min-height: 44px; font-size: 13px; }
	@keyframes show { from { opacity: 0; transform: translateY(12px); } }

	@media (max-width: 699px) and (max-height: 800px) {
		.ride { top: 82px; transform: scale(0.43); }
	}
	@media (max-width: 699px) and (max-height: 680px) { .ride { top: 66px; transform: scale(0.37); } }
	@media (min-width: 700px) {
		.ride { top: 100px; transform: scale(0.85); }
		.info { right: auto; left: var(--gut); top: 560px; }
	}
	@media (min-width: 1000px) {
		.ride { top: 96px; transform: scale(1); translate: calc(var(--x, 0) * -22px) calc(var(--y, 0) * -14px); transition: translate 0.7s var(--ease); }
		.info { left: 56%; top: auto; bottom: 80px; translate: -50% 0; }
		.info.open { width: min(34vw, 560px); max-width: none; }
		.name, #vehicle-specs { padding-inline: 18px; }
	}
	@media (min-width: 1241px) { dl { grid-template-columns: repeat(4, auto); justify-content: space-between; } dd { font-size: 17px; max-width: 7.5em; } }
	@media (min-width: 1000px) and (max-height: 820px) { .ride { transform: scale(0.8); } }
	@media (min-width: 1000px) and (max-width: 1240px) { .ride { transform: scale(0.62); } }
	@media (min-width: 1700px) and (min-height: 960px) { .ride { transform: scale(1.18); } }

	/* Hovering or tapping the vehicle is enough, so the closed button shows only when a keyboard reaches it. */
	.info:not(.open):not(:has(:focus-visible)) { opacity: 0; pointer-events: none; }
	@media (hover: hover) and (pointer: fine) {
		.open .name i { display: none; }
	}

	/* Phones and tablets have no mouse, so there the vehicle drifts as the page scrolls. */
	@media (max-width: 999px) and (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: scroll()) {
			.ride { animation: sink linear both; animation-timeline: scroll(root); animation-range: 0 700px; }
		}
	}
	@keyframes sink { to { translate: 0 90px; } }
	/* Short phones: a smaller vehicle, so the card does not cover it. */
	@media (max-width: 699px) and (max-height: 720px) { .ride { transform: scale(0.44); } }
</style>
