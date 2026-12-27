<script lang="ts">
	import '../app.css';
	import { onNavigate } from '$app/navigation';
	import { asset } from '$app/paths';
	import { liquid } from '#lib/theme/index.js';
	import type { LayoutProps } from './$types';
	let { children }: LayoutProps = $props();

	/** How deep a page is: home, then the information pages, then practice. */
	const depth = (path = '') => (/\/(try|drill)\/?$/.test(path) ? 2 : /\/(tests|plans|privacy)\/?$/.test(path) ? 1 : 0);
	const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

	// Going deeper, the next page rises like liquid. Going back, the old page drains away. Between equals, a short fade.
	onNavigate((nav) => {
		const from = nav.from?.url.pathname, to = nav.to?.url.pathname;
		if (from === to || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const way = Math.sign(depth(to) - depth(from));
		return new Promise<void>((go) => {
			const root = document.documentElement;
			root.classList.toggle('draining', way < 0);
			const change = document.startViewTransition(async () => {
				go();
				await nav.complete;
			});
			change.ready.then(() => {
				const clip = Array.from({ length: 21 }, (_, i) => liquid(ease(way < 0 ? 1 - i / 20 : i / 20), innerWidth, innerHeight));
				if (!way) root.animate({ opacity: [0, 1] }, { duration: 220, pseudoElement: '::view-transition-new(root)' });
				else root.animate({ clipPath: clip }, { duration: way < 0 ? 340 : 400, fill: 'forwards', pseudoElement: `::view-transition-${way < 0 ? 'old' : 'new'}(root)` });
			}).catch(() => {}); // The browser skipped the motion. The page has already changed.
			change.finished.finally(() => root.classList.remove('draining'));
		});
	});
</script>

<svelte:head><link rel="icon" href={asset('favicon.svg')} /></svelte:head>
{@render children()}
