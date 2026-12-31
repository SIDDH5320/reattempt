<script lang="ts">
	import type { Message } from '#lib/messages/index.js';
	import Button from './Button.svelte';
	import Notice from './Notice.svelte';
	/** Shown while a test is paused, or when the student wants to quit. The question stays hidden, so nobody gains time. */
	let { title, message, oncarry, onmark, onquit }: { title: string; message: Message; oncarry: () => void; onmark?: () => void; onquit: () => void } = $props();
	const focus = (el: HTMLElement) => el.focus({ preventScroll: true });
</script>

<h1 {@attach focus} tabindex="-1" class="display display-l mt-8 outline-none">{title}</h1>
<div class="mt-6"><Notice {message} /></div>
<div class="mt-7 grid gap-3">
	<Button onclick={oncarry}>Carry on</Button>
	{#if onmark}<Button kind="line" onclick={onmark}>Stop and mark what I wrote</Button>{/if}
	<Button kind="line" onclick={onquit}>Quit the test</Button>
</div>
