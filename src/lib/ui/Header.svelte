<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { menu, pages, top } from '#lib/config/menu.js';
	import { site } from '#lib/config/site.js';
	import { page } from '$app/state';
	import ThemePicker from './ThemePicker.svelte';
	let { home = false }: { home?: boolean } = $props();

	/** Long pages: the menu scrolls away with the page, and comes back when the reader scrolls up. */
	let bar = $state<'top' | 'away' | 'shown' | 'leaving'>('top');
	onMount(() => {
		let last = scrollY;
		const moved = () => {
			const y = scrollY, by = y - last;
			// While it is out, it stays until the page is back at the top, so it lands exactly in its place.
			if (y <= (bar === 'top' ? 140 : 0)) bar = 'top';
			else if (bar === 'top') bar = 'away';
			else if (by < -6) bar = 'shown';
			else if (by > 6 && bar === 'shown') bar = 'leaving';
			else if (Math.abs(by) <= 6) return;
			last = y;
		};
		moved();
		addEventListener('scroll', moved, { passive: true });
		return () => removeEventListener('scroll', moved);
	});
</script>

<a href="#main" class="skip">Skip to the page</a>
<header class={bar}>
	<div class={["bar", bar]}>
		<div class={[home ? "px-[var(--gut)]" : "wrap", "flex items-center gap-4 sm:gap-8 py-2 sm:pt-4 text-[15px] sm:text-[16px] font-[650]"]}>
			<a href={resolve('/')} class="mr-auto inline-flex items-center min-h-11 whitespace-nowrap">{#if home}<span class="sm:hidden">SSB practice</span><span class="hidden sm:inline">{site.tagline}</span>{:else}{site.name}{/if}</a>
			<nav aria-label="Main" class="flex gap-4 sm:gap-8 min-[1000px]:max-xl:gap-5">
				{#each pages as l (l.id)}
					<a href={resolve(l.to)} aria-current={page.route.id === l.id ? 'page' : undefined} class={["aria-[current]:underline decoration-[2.5px] items-center min-h-11 whitespace-nowrap hover:underline underline-offset-4", top.some((t) => t.id === l.id) ? "inline-flex" : "hidden min-[1000px]:inline-flex"]}>{l.name}</a>
				{/each}
			</nav>
			<ThemePicker />
		</div>
	</div>
</header>

<!-- Phones: the main pages, always one tap away. A test hides the header, so it hides this too. -->
<nav class="tabs" aria-label="Pages">
	{#each menu as l (l.id)}
		<a href={resolve(l.to)} aria-current={page.route.id === l.id ? 'page' : undefined}>
			<i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d={l.icon} /></svg></i>{l.short}
		</a>
	{/each}
</nav>

<style>
	/* The header keeps its height, so the page does not jump when the menu leaves it. */
	header { position: relative; z-index: 10; height: 52px; }
	.bar:not(.top) { position: fixed; inset: 0 0 auto; background: var(--bg); color: var(--tx); box-shadow: 0 10px 24px -14px var(--shade); }
	.bar:is(.away, .leaving) { transform: translateY(-120%); }
	.bar:is(.shown, .leaving) { transition: transform var(--t-small) var(--ease); }
	.bar:focus-within { transform: none; }
	.skip { position: absolute; left: 12px; top: -80px; z-index: 20; padding: 12px 18px; border-radius: 9px; background: var(--btn); color: var(--btn-tx); font-weight: 800; }
	.skip:focus { top: 8px; }
	.tabs { position: fixed; z-index: 12; inset: auto 0 0; display: grid; grid-template-columns: repeat(5, 1fr); height: var(--tabs); padding: 4px 4px 0; background: var(--sheet); color: var(--ink); box-shadow: 0 -10px 24px -14px var(--shade); view-transition-name: tabs; }
	.tabs a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; font-size: 12.5px; font-weight: 650; line-height: 1.2; }
	.tabs i { display: grid; place-items: center; width: 52px; height: 29px; border-radius: 15px; transition: background-color var(--t-small); }
	.tabs a:active i { background: var(--line); }
	.tabs [aria-current] { font-weight: 850; }
	.tabs [aria-current] i { background: var(--accent); color: var(--accent-ink); }
	:global(body:has(.tabs)) { padding-bottom: var(--tabs); }
	@media (min-width: 1000px) { .tabs { display: none; } }
	@media (min-width: 640px) { header { height: 60px; } }
</style>
