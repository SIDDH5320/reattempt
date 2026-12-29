<script lang="ts">
	import type { Message } from '#lib/messages/index.js';
	let { message, live = false }: { message: Message; live?: boolean } = $props();
</script>

<p class="text-[length:var(--fs-body)] leading-normal" role={live ? 'alert' : undefined}>
	<b class="block text-intro font-extrabold leading-tight mb-1">{message.issue}</b>
	{message.joke} <span class="font-bold">{message.fix}</span>
</p>
