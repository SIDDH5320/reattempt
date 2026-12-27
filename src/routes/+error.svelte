<script lang="ts">
	import { resolve } from '$app/paths';
	import { say } from '#lib/messages/index.js';
	import Button from '#lib/ui/Button.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Notice from '#lib/ui/Notice.svelte';
</script>

<svelte:head><title>Page not found</title><meta name="robots" content="noindex" /></svelte:head>
<Header />
<main id="main" class="wrap py-16">
	<h1 class="display display-xl text-big mb-8">404</h1>
	<Notice message={say.notFound} />
	<div class="mt-8"><Button href={resolve('/')} arrow>Go to the start</Button></div>
</main>
<Footer />
