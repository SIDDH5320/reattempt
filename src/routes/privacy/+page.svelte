<script lang="ts">
	import { site } from '#lib/config/site.js';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Seo from '#lib/ui/Seo.svelte';
	const parts = [
		['What you write in a test', 'Your practice answers, and anything you write in the PIQ practice form, stay on your screen. They are not saved and not sent to us. They are gone when you leave or refresh the page.'],
		['What your phone remembers', 'The theme you chose, how many times you finished each free test, and the name and time of each test or PIQ practice you finish. They are stored in your browser and not sent to us. Clear your browser data to remove them.'],
		['My Prep', 'Your plans, ticked topics and notes are stored in your browser so you can come back to them. They are not sent to us. Anyone who uses this browser can read them. To remove them, use "Delete everything" at the end of the My Prep page, or clear your browser data.'],
		['Calendar alerts', 'If you choose Google Calendar for a plan, the name and time of that plan go to Google. The calendar file is made in your browser and is not sent to us.'],
		['Accounts and payments', 'There are none yet. We do not ask for your name, email, phone number or card.'],
		['Cookies and tracking', 'This site sets no cookies and has no ads or tracking tools.'],
		['Our hosting company', 'Like any website, the company that hosts these pages may keep technical records of visits, such as your IP address, for security.'],
		['When this changes', 'When accounts open, answers will be saved so you can come back to them. We will update this page before that happens.']
	];
</script>

<Seo title="Privacy | {site.name}" description="What this site keeps about you today: your theme, your free tries, and what you keep in My Prep, all in your own browser." path="/privacy/" />
<div class="pale min-h-svh">
	<Header />
	<main id="main" class="wrap pt-10 pb-10 lg:pt-16">
		<p class="mb-3 text-lead font-bold">Privacy</p>
		<h1 class="display text-[clamp(36px,calc(13vw-14px),150px)] max-w-[9ch]">We never see what you write</h1>
		<p class="mt-6 text-intro max-w-[44ch]">Nothing you write is sent to us. Here is the full list of what stays in your own browser.</p>
		<dl class="mt-10 max-w-[720px]">
			{#each parts as [h, t] (h)}<dt class="font-extrabold text-intro">{h}</dt><dd class="mb-7">{t}</dd>{/each}
			<dt class="font-extrabold text-intro">Questions</dt>
			<dd>Message us on Instagram, <a class="link" href={site.instagram} rel="noopener">{site.instagramName}</a>.</dd>
		</dl>
	</main>
	<Footer />
</div>
