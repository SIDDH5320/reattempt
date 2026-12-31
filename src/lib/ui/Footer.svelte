<script lang="ts">
	import { resolve } from '$app/paths';
	import { menu, start } from '#lib/config/menu.js';
	import { site } from '#lib/config/site.js';
</script>

<footer class="wrap pt-10 pb-10 text-note">
	<nav aria-label="Footer" class="grid grid-cols-2 justify-items-start sm:flex sm:flex-wrap gap-x-7 gap-y-1">
		<a class="link inline-flex items-center min-h-11" href={resolve('try/')}>Try one word</a>
		{#each [start, ...menu.slice(1)] as l (l.id)}<a class="link inline-flex items-center min-h-11" href={resolve(l.to)}>{l.name}</a>{/each}
		<a class="link inline-flex items-center min-h-11" href={resolve('privacy/')}>Privacy</a>
		<a class="link inline-flex items-center min-h-11" href={site.instagram} rel="noopener">Instagram {site.instagramName}</a>
		<a class="link inline-flex items-center min-h-11" href={site.youtube} rel="noopener">YouTube {site.youtubeName}</a>
	</nav>
	<p class="mt-5 max-w-[60ch]">{site.disclaimer} It does not give official marks or predict selection.</p>
	<p class="mt-3 max-w-[60ch] text-[13px]">{site.photoCredits}</p>
</footer>
