<script lang="ts">
	import { site } from '#lib/config/site.js';
	let { title, description = site.description, path }: { title: string; description?: string; path: string } = $props();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	{#if site.url}
		<link rel="canonical" href="{site.url}{path}" />
		<meta property="og:url" content="{site.url}{path}" />
		<meta property="og:image" content="{site.url}/share.png" />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>
