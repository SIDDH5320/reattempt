<script lang="ts">
	import { resolve } from '$app/paths';
	import { say } from '#lib/messages/index.js';
	import Button from '#lib/ui/Button.svelte';
	import Contours from '#lib/ui/Contours.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Notice from '#lib/ui/Notice.svelte';
	import Vehicle from '#lib/ui/Vehicle.svelte';
</script>

<svelte:head><title>Page not found</title><meta name="robots" content="noindex" /></svelte:head>
<div class="relative overflow-hidden">
	<Contours />
	<Header />
	<main id="main" class="wrap relative pb-14">
		<div class="big">
			<h1 class="display text-big">404</h1>
			<div class="lost"><Vehicle /></div>
		</div>
		<div class="max-w-[520px] relative"><Notice message={say.notFound} /></div>
		<div class="mt-7 flex flex-wrap gap-3"><Button href={resolve('/')} arrow>Go to the start</Button><Button href={resolve('try/')} kind="line">Try one word</Button></div>
	</main>
</div>
<Footer />

<style>
	.big { position: relative; margin-block: 10px 64px; }
	h1 { font-size: min(43vw, 62svh); line-height: 0.86; animation: up var(--t-move) both var(--ease); }
	/* The vehicle comes in along its nose and parks in front of the zero. */
	.lost { position: absolute; left: min(48vw, 69svh); top: 50%; width: 880px; height: 880px; margin: -350px 0 0 -440px; transform: scale(0.34); pointer-events: none; animation: park 0.9s 0.2s both var(--ease); }
	@media (min-width: 1000px) { .big { margin-bottom: 26px; } .lost { transform: scale(0.62); } }
	@keyframes up { from { transform: translateY(40px); opacity: 0; } }
	@keyframes park { from { translate: var(--go); scale: 0.6; opacity: 0; } }
</style>
