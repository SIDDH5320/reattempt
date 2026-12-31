<script lang="ts">
	import { resolve } from '$app/paths';
	import { minutesIn, rounds } from '#lib/config/drill.js';
	import Sample from './Sample.svelte';
	import { rise } from './seen.js';
	/** The tests that are open today, one tap away. A test joins by itself when it joins the free set. */
</script>

<ul>
	{#each rounds as r, i (r.id)}
		<li {@attach rise(i * 70)}>
			<a href={`${resolve('drill/')}?test=${r.id}`} aria-label="Start {r.name}: {r.count}, about {minutesIn([r])} minutes">
				<span class="pic"><Sample name={r.name} /></span>
				<b>{r.name}</b>
				<span class="note">{r.count}<br />About {minutesIn([r])} min</span>
			</a>
		</li>
	{/each}
</ul>

<style>
	ul { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 20px; }
	a { display: block; height: 100%; padding: 10px 10px 14px; border-radius: 14px; background: var(--accent); color: var(--accent-ink); transition: transform var(--t-small) var(--pop); }
	a:hover { transform: translateY(-5px); }
	a:active { transform: scale(0.97); }
	.pic { display: block; padding: 8px 14px; border-radius: 8px; background: var(--sheet); }
	b { display: block; margin: 12px 4px 0; font-weight: 900; font-size: 24px; letter-spacing: -0.035em; line-height: 1; }
	.note { display: block; margin: 5px 4px 0; font-size: 15px; font-weight: 600; line-height: 1.3; }
	@media (min-width: 900px) {
		ul { grid-template-columns: repeat(4, 1fr); gap: 18px; margin-top: 30px; }
		a { padding: 14px 14px 20px; border-radius: 18px; }
		.pic { padding: 14px 24px; border-radius: 10px; }
		b { margin-top: 18px; font-size: 38px; }
		.note { font-size: 17px; }
	}
</style>
