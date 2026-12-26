<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/config/site.js';
	import ThemePicker from './ThemePicker.svelte';
	let { home = false }: { home?: boolean } = $props();
</script>

<header class={[home ? "px-[var(--gut)]" : "wrap", "flex items-center gap-4 sm:gap-8 pt-2 sm:pt-4 text-[15px] sm:text-[16px] font-[650] relative z-10"]}>
	<a href={resolve('/')} class="mr-auto inline-flex items-center min-h-11">{#if home}<span class="sm:hidden">SSB practice</span><span class="hidden sm:inline">{site.tagline}</span>{:else}{site.name}{/if}</a>
	<nav aria-label="Main" class="flex gap-4 sm:gap-8">
		<a href={resolve('tests/')} class="inline-flex items-center min-h-11 hover:underline underline-offset-4">Tests</a>
		<a href={resolve('plans/')} class="inline-flex items-center min-h-11 hover:underline underline-offset-4">Plans</a>
	</nav>
	<ThemePicker />
</header>
