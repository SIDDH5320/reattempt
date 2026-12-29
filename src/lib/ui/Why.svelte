<script lang="ts">
	import { why } from '#lib/config/why.js';
	import { rise } from './seen.js';
	/** Practising from a word list next to practising here, line by line. */
</script>

<table>
	<thead><tr><th scope="col">With a word list</th><th scope="col">Here</th></tr></thead>
	<tbody>
		{#each why as w, i (w.here)}<tr {@attach rise(i * 70)}><td>{w.alone}</td><td>{w.here}</td></tr>{/each}
	</tbody>
</table>

<style>
	table { width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 0; margin-top: 28px; }
	th, td { width: 50%; padding: 14px 12px; text-align: left; vertical-align: top; font-size: 15.5px; line-height: 1.3; }
	th { font-weight: 900; font-size: 18px; letter-spacing: -0.02em; line-height: 1.1; }
	:is(th, td):first-child { padding-left: 0; }
	td { border-top: 2px solid var(--line); }
	:is(th, td):last-child { background: var(--accent); color: var(--accent-ink); font-weight: 750; }
	th:last-child { border-radius: 14px 14px 0 0; font-weight: 900; }
	td:last-child { border-top-color: color-mix(in srgb, var(--accent-ink) 22%, var(--accent)); }
	tr:last-child td:last-child { border-radius: 0 0 14px 14px; }
	@media (min-width: 900px) {
		table { margin-top: 0; }
		th, td { padding: 22px 26px; font-size: 20px; }
		th { font-size: 28px; }
	}
</style>
