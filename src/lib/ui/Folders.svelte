<script lang="ts">
	import { resolve } from '$app/paths';
	import { foldersOf } from '#lib/config/folders.js';
	import { plans, plansOpen, priceOf } from '#lib/config/plans.js';
	import { samples } from '#lib/config/samples.js';
	import { tests } from '#lib/config/tests.js';
	import Roll from './Roll.svelte';
	import Sample from './Sample.svelte';
	import { rise } from './seen.js';

	/** What each plan holds, as folders. Tap one and its papers come out below it. */
	let code = $state((plans.find((p) => p.pick) ?? plans[0]).code);
	let opened = $state(tests[0].name);
	const plan = $derived(plans.find((p) => p.code === code) ?? plans[0]);
	const folders = $derived(foldersOf(plan));
</script>

{#snippet taste(name: string)}
	{const s = $derived(samples[name])}
	<div class="taste">
		<b class="tag">Sample {name}</b>
		{#if s.picture}<div class="pic"><img class={{ hazy: s.hazy }} src={s.picture} width="840" height="630" alt="A drawn scene. The story is yours to write, so it is not described here." /></div>{/if}
		<div>
			{#if s.word}<p class="word">{s.word}</p>{/if}
			{#if s.text}<p class="text">{s.text}</p>{/if}
			{#if s.list}<ol>{#each s.list as x (x)}<li>{x}</li>{/each}</ol>{/if}
			<p class="ask">{s.ask}</p>
		</div>
	</div>
{/snippet}

<fieldset>
	<legend>Choose a plan to see its folders</legend>
	{#each plans as p (p.code)}
		<label><input class="sr-only" type="radio" name="folders" value={p.code} bind:group={code} /><span>{priceOf(p)}</span></label>
	{/each}
</fieldset>
<p class="about" aria-live="polite">
	<b>{plan.name}{plan.days ? `, ${plan.days} days.` : '.'}</b>
	{#if plan.price}Free set included.{#if !plansOpen}{' '}Not open yet, so nothing to pay today.{/if}{:else}No payment, no login.{/if}
</p>

<ul class="folders">
	{#each folders as f, i (f.name)}
		<li>
			<button type="button" class={["folder", { on: opened === f.name, empty: !f.total }]} aria-expanded={opened === f.name} aria-controls="folder-{i}" onclick={() => (opened = opened === f.name ? '' : f.name)} {@attach rise((i % 4) * 70)}>
				<span class="back" aria-hidden="true"></span>
				{#if f.total}<span class="sheet two" aria-hidden="true"></span><span class="sheet" aria-hidden="true"></span>{/if}
				<span class="front">
					<strong>{f.name}</strong>
					<span class="count">{#if f.total}<b><Roll value={f.total} /></b> {f.unit}{:else}Not in this plan{/if}</span>
				</span>
			</button>
			<div class="papers" id="folder-{i}" hidden={opened !== f.name}>
				{#if opened === f.name}
					<div class="how">
						<div class="sample"><Sample name={f.name} /></div>
						<p><b>{tests[i].full}</b>{tests[i].does}</p>
					</div>
					{#if f.total}
						<ul class="piles">
							{#each f.piles as p, n (p.name)}
								<li class={{ many: p.many }} style="--n:{n}">
									<b>{p.name}</b>
									<span>{p.holds}</span>
									{#if p.test}<a href={`${resolve('drill/')}?test=${p.test}`} aria-label="{p.state}: start the free {f.name}">{p.state}<svg width="16" height="12" viewBox="0 0 20 14" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M0 7h17M11 1l6 6-6 6" /></svg></a>{:else}<em>{p.state}</em>{/if}
								</li>
							{/each}
						</ul>
					{:else}
						<p class="none"><b>This folder is empty in the free plan.</b> It fills up from {f.from}. The sample is free for everyone.</p>
					{/if}
					{@render taste(f.name)}
				{/if}
			</div>
		</li>
	{/each}
</ul>

<style>
	fieldset { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 28px; max-width: 560px; }
	legend { font-weight: 700; margin-bottom: 10px; }
	label { display: grid; place-items: center; min-height: 48px; border: 2.5px solid var(--ink); border-radius: 11px; font-weight: 900; font-size: 16px; letter-spacing: -0.02em; cursor: pointer; transition: background-color var(--t-small), color var(--t-small); }
	label:has(:checked) { background: var(--ink); color: var(--paper); }
	label:has(:focus-visible) { outline: 3px solid var(--ink); outline-offset: 3px; }
	.about { margin-top: 12px; font-size: 15px; line-height: 1.4; }

	/* The open folder's papers take a full row. `dense` lets the next folders fill the gap beside it. */
	.folders { --gap: 12px; display: grid; grid-template-columns: 1fr 1fr; grid-auto-flow: dense; gap: var(--gap); margin-top: 26px; }
	.folders > li { display: contents; }
	.folder { position: relative; display: block; width: 100%; height: 152px; text-align: left; color: var(--accent-ink); }
	.folder > span { position: absolute; }
	/* The back of the folder, with its tab. */
	.back { inset: 14px 0 0; border-radius: 0 14px 14px; background: color-mix(in srgb, var(--accent) 72%, var(--ink)); }
	.back::before { content: ''; position: absolute; left: 0; bottom: 100%; width: 46%; height: 14px; border-radius: 10px 10px 0 0; background: inherit; }
	.sheet { left: 10px; right: 10px; top: 32px; height: 60px; border-radius: 6px 6px 0 0; background: var(--card); box-shadow: 0 -1px 0 var(--line); transition: transform var(--t-move) var(--pop); }
	.two { left: 18px; right: 18px; top: 24px; background: var(--line); }
	.front { inset: 46px 0 0; display: flex; flex-direction: column; justify-content: space-between; padding: 12px 14px 13px; border-radius: 12px 12px 14px 14px; background: var(--accent); }
	.front strong { font-weight: 900; font-size: clamp(20px, 5.2vw, 36px); letter-spacing: -0.035em; line-height: 1; }
	.count { font-size: 15px; font-weight: 650; line-height: 1.15; }
	.count b { font-weight: 900; font-size: 22px; letter-spacing: -0.03em; }
	.empty .back { background: var(--line); }
	.empty .front { background: var(--paper); color: var(--ink); box-shadow: inset 0 0 0 2.5px var(--line); }
	.folder:hover .sheet, .on .sheet { transform: translateY(-8px); }
	.folder:hover .two, .on .two { transform: translateY(-5px); }

	/* The open folder runs down into its papers. */
	.on .front { border-radius: 12px 12px 0 0; }
	.on::after { content: ''; position: absolute; left: 0; right: 0; top: 100%; height: calc(var(--gap) + 18px); background: var(--accent); }
	.on.empty::after { background: var(--line); }
	.on.empty .front { background: var(--line); }
	.papers { position: relative; grid-column: 1 / -1; padding: 14px; border-radius: 18px; background: var(--accent); color: var(--accent-ink); animation: out var(--t-move) var(--ease); }
	.papers[hidden] { display: none; }
	.on.empty + .papers { background: var(--line); color: var(--ink); }
	.how { display: grid; grid-template-columns: 112px 1fr; gap: 14px; align-items: center; }
	.sample { padding: 8px; border-radius: 10px; background: var(--sheet); }
	.how p { font-size: 15px; line-height: 1.35; }
	.how b { display: block; font-weight: 850; line-height: 1.2; margin-bottom: 3px; }
	.piles { display: grid; gap: 15px; margin-top: 14px; }
	.piles li { position: relative; display: grid; grid-template-columns: 1fr auto; column-gap: 12px; align-items: center; padding: 11px 14px; border-radius: 8px; background: var(--card); color: var(--card-tx); font-size: 15px; line-height: 1.3; animation: out var(--t-move) calc(var(--n) * 70ms) both var(--ease); }
	/* More than one paper: the edges of the others show below. */
	.piles .many { box-shadow: 0 3px 0 var(--line), 0 5px 0 var(--ink), 0 6px 0 var(--card); }
	.piles b { font-weight: 900; font-size: 17px; letter-spacing: -0.02em; }
	.piles span { grid-column: 1; }
	.piles em { grid-column: 2; grid-row: 1 / 3; font-style: normal; font-weight: 700; font-size: 14px; text-align: right; max-width: 13ch; }
	.piles a { grid-column: 2; grid-row: 1 / 3; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 4px 14px; border-radius: 8px; background: var(--ink); color: var(--card); font-weight: 800; }
	.piles a:active { transform: scale(0.95); }

	/* The sample paper. */
	.taste { grid-column: 1 / -1; margin-top: 15px; padding: 14px; border-radius: 8px; background: var(--card); color: var(--card-tx); }
	.tag { display: block; margin-bottom: 8px; font-size: 14px; font-weight: 750; }
	.pic { overflow: hidden; border-radius: 6px; margin-bottom: 12px; }
	.pic img { display: block; width: 100%; height: auto; }
	.hazy { filter: blur(5px) grayscale(1) contrast(0.85); }
	.word { padding-block: 10px 14px; font-weight: 900; font-size: 44px; letter-spacing: -0.035em; line-height: 1; }
	.text { font-size: 17px; font-weight: 650; line-height: 1.4; max-width: 60ch; }
	.taste ol { display: grid; gap: 5px; font-size: 16px; line-height: 1.35; list-style: decimal; padding-left: 22px; font-weight: 650; }
	.ask { margin-top: 10px; font-size: 15px; line-height: 1.4; }
	.none { margin-top: 14px; font-size: 16px; }
	@keyframes out { from { opacity: 0; transform: translateY(-14px); } }

	@media (min-width: 900px) {
		fieldset { margin-top: 44px; }
		.about { font-size: 18px; }
		.folders { --gap: 18px; grid-template-columns: repeat(4, 1fr); margin-top: 36px; }
		.folder { height: 214px; }
		.back { top: 18px; } .back::before { height: 18px; }
		.sheet { top: 42px; height: 80px; } .two { top: 32px; }
		.front { top: 66px; padding: 18px 20px; }
		.count { font-size: 17px; } .count b { font-size: 34px; }
		.papers { display: grid; grid-template-columns: 1fr 1.5fr; gap: 28px; align-items: center; padding: 26px; }
		.how { grid-template-columns: 170px 1fr; gap: 20px; }
		.how p { font-size: 18px; }
		.piles { grid-template-columns: repeat(3, 1fr); margin: 0; }
		.piles li { display: flex; flex-direction: column; align-items: flex-start; min-height: 140px; padding: 16px 18px; font-size: 17px; }
		.piles b { font-size: 21px; line-height: 1.1; margin-bottom: 4px; }
		.piles em { margin-top: auto; text-align: left; max-width: none; font-size: 15px; }
		.none { margin: 0; font-size: 19px; }
		.piles a { margin-top: auto; }
		.taste { margin: 0; padding: 24px 28px; }
		.taste:has(.pic) { display: grid; grid-template-columns: 1.1fr 1fr; column-gap: 32px; align-items: center; }
		.taste .pic { margin: 0; } .taste:has(.pic) .tag { grid-column: 1 / -1; }
		.word { font-size: 84px; } .text { font-size: 21px; } .taste ol { font-size: 19px; } .ask { font-size: 18px; }
	}
</style>
