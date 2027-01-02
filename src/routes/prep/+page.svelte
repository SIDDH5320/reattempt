<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { resolve } from '$app/paths';
	import { openFree } from '#lib/config/plans.js';
	import { planMinutes, prepLimits, topics } from '#lib/config/prep.js';
	import { site } from '#lib/config/site.js';
	import { say, type Message } from '#lib/messages/index.js';
	import { bestStreak, byDay, calendarFile, clearPrep, dateOf, dayOf, dueAt, googleLink, inOrder, readNotes, readPrep, saveNotes, savePrep, shift, streakOf, type Prep, type Task } from '#lib/prep/store.js';
	import Button from '#lib/ui/Button.svelte';
	import Falling from '#lib/ui/Falling.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Notice from '#lib/ui/Notice.svelte';
	import Seo from '#lib/ui/Seo.svelte';
	import Wave from '#lib/ui/Wave.svelte';

	/** The page is built before anyone opens it, so the numbers appear once the browser has read its own record. */
	let ready = $state(false);
	let blocked = $state(false);
	let prep = $state.raw<Prep>({ tests: [], tasks: [], topics: {} });
	let now = $state(Date.now());

	const today = $derived(dayOf(now));
	const days = $derived(byDay(prep, (id) => topics.find((t) => t.id === id)?.name));
	const on = (day: string) => days.get(day)?.length ?? 0;
	const week = $derived(Array.from({ length: 7 }, (_, i) => shift(today, i - 6)));
	const streak = $derived(streakOf(days, today));
	const best = $derived(bestStreak(days));
	const covered = $derived(topics.filter((t) => prep.topics[t.id]).length);

	/** The day whose list is open. Until one is picked: today, or yesterday while today is still empty. */
	let picked = $state('');
	const shown = $derived(week.includes(picked) ? picked : on(today) || !on(shift(today, -1)) ? today : shift(today, -1));

	/** The same thing finished twice is one line with a count. */
	const list = $derived.by(() => {
		const names = new Map<string, number>();
		for (const d of days.get(shown) ?? []) names.set(d.name, (names.get(d.name) ?? 0) + 1);
		return [...names];
	});

	const line = $derived.by(() => {
		const t = on(today), y = on(shift(today, -1));
		if (!days.size) return 'Nothing here yet. Finish a test or tick one thing, and it is counted.';
		if (t) return `You finished ${t} today${y ? `, and ${y} yesterday` : ''}.`;
		if (y) return `Yesterday you finished ${y}. Finish one thing today to keep your streak.`;
		return 'Nothing yet today. One small thing starts a new streak.';
	});

	const date = (day: string, how: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-IN', how).format(dateOf(day));
	const nameOf = (day: string) =>
		day === today ? 'Today' : day === shift(today, 1) ? 'Tomorrow' : day === shift(today, -1) ? 'Yesterday' : date(day, { weekday: 'short', day: 'numeric', month: 'short' });
	const clock = (t: Task) => new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).format(dueAt(t)).toUpperCase();
	const when = (t: Task) => `${nameOf(t.day)}${t.time ? `, ${clock(t)}` : ''}`;

	/** Reads first, so a second tab's changes are kept. If the browser refuses to save, the page still works for this visit. */
	function change(edit: (p: Prep) => Prep) {
		prep = edit(blocked ? prep : readPrep());
		blocked = !savePrep(prep);
		now = Date.now();
	}
	const edit = (id: string, to: Partial<Task>) => change((p) => ({ ...p, tasks: p.tasks.map((t) => (t.id === id ? { ...t, ...to } : t)) }));

	// ---- Plans ----
	let what = $state('');
	let day = $state('');
	let time = $state('');
	let wrong = $state<Message>();
	let whatBox = $state<HTMLInputElement>();
	let dayBox = $state<HTMLInputElement>();
	let timeBox = $state<HTMLInputElement>();
	/** The plan whose alert choices are open. A new plan with a time opens by itself. */
	let alertFor = $state('');
	let removed = $state.raw<Task>();

	const open = $derived(prep.tasks.filter((t) => !t.done).sort(inOrder));
	const doneToday = $derived(prep.tasks.filter((t) => t.done && dayOf(t.done) === today).sort((a, b) => b.done - a.done));

	function add(e: SubmitEvent) {
		e.preventDefault();
		const name = what.trim();
		wrong = !name ? say.prep.noName : !day ? say.prep.noDay : dueAt({ day, time }) <= Date.now() ? say.prep.gone : undefined;
		if (wrong) return (!name ? whatBox : !day || !time ? dayBox : timeBox)?.focus();
		const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
		change((p) => ({ ...p, tasks: [...p.tasks, { id, name, day, time, done: 0 }] }));
		alertFor = time ? id : '';
		removed = undefined;
		what = time = '';
	}
	function remove(t: Task) {
		removed = t;
		change((p) => ({ ...p, tasks: p.tasks.filter((x) => x.id !== t.id) }));
	}
	function undo() {
		const back = removed;
		if (back) change((p) => ({ ...p, tasks: [...p.tasks, back] }));
		removed = undefined;
	}
	function calendar(t: Task) {
		const url = URL.createObjectURL(new Blob([calendarFile(t, planMinutes)], { type: 'text/calendar' }));
		const a = document.createElement('a');
		a.href = url;
		a.download = 'plan.ics';
		a.click();
		setTimeout(() => URL.revokeObjectURL(url), 60000);
	}
	const toForm = () => whatBox?.focus();

	// ---- Topics ----
	const tickTopic = (id: string, yes: boolean) =>
		change((p) => {
			const { [id]: _, ...rest } = p.topics;
			return { ...p, topics: yes ? { ...rest, [id]: Date.now() } : rest };
		});

	// ---- Notes ----
	let notes = $state('');
	let noteState = $state<'' | 'saving' | 'saved'>('');
	let timer: ReturnType<typeof setTimeout> | undefined;
	function typed() {
		noteState = 'saving';
		clearTimeout(timer);
		timer = setTimeout(keep, 400);
	}
	function keep() {
		if (noteState !== 'saving') return;
		clearTimeout(timer);
		blocked = !saveNotes(notes);
		noteState = blocked ? '' : 'saved';
	}

	async function wipe() {
		if (!confirm('Delete your record, streak, plans, topics and notes? This cannot be undone.')) return;
		clearTimeout(timer);
		clearPrep();
		prep = { tests: [], tasks: [], topics: {} };
		notes = noteState = picked = alertFor = '';
		removed = undefined;
		await tick();
		scrollTo(0, 0);
	}

	onMount(() => {
		const read = () => {
			now = Date.now();
			if (blocked) return;
			prep = readPrep();
			if (noteState !== 'saving') notes = readNotes();
		};
		read();
		day = shift(today, 1);
		ready = true;
		// Plans become due, and midnight starts a new day, while the page is open.
		const minute = setInterval(() => (now = Date.now()), 20000);
		const seen = () => (document.hidden ? keep() : read());
		addEventListener('storage', read);
		addEventListener('pagehide', keep);
		document.addEventListener('visibilitychange', seen);
		return () => {
			keep();
			clearInterval(minute);
			removeEventListener('storage', read);
			removeEventListener('pagehide', keep);
			document.removeEventListener('visibilitychange', seen);
		};
	});
</script>

<Seo title="My Prep: track your SSB practice | {site.name}" description="See what you finished each day, keep a streak, plan your practice, tick off SSB topics and keep notes. Saved in your own browser. No login." path="/prep/" />

{#snippet row(t: Task)}
	{const late = $derived(!t.done && dueAt(t) <= now)}
	<li class={{ done: t.done }}>
		<label class="check">
			<input type="checkbox" checked={!!t.done} onchange={(e) => edit(t.id, { done: e.currentTarget.checked ? Date.now() : 0 })} />
			<span><b>{t.name}</b><small>{t.done ? 'Done today' : `${when(t)}${late ? (t.day === today ? '. Time to start.' : '. Not done yet.') : ''}`}</small></span>
		</label>
		{#if !t.done}
			<div class="tools">
				{#if late && t.day !== today}<button type="button" onclick={() => edit(t.id, { day: today, time: '' })}>Move to today<span class="sr-only">: {t.name}</span></button>
				{:else if !late && t.time}<button type="button" aria-expanded={alertFor === t.id} onclick={() => (alertFor = alertFor === t.id ? '' : t.id)}>Set an alert<span class="sr-only">: {t.name}</span></button>{/if}
				<button type="button" onclick={() => remove(t)}>Remove<span class="sr-only">: {t.name}</span></button>
			</div>
			{#if alertFor === t.id && !late && t.time}
				<div class="alert">
					<p>This site cannot ring when it is closed. Your calendar can.</p>
					<div><a href={googleLink(t, planMinutes)} target="_blank" rel="noopener noreferrer">Google Calendar</a><button type="button" onclick={() => calendar(t)}>iPhone or other calendar</button></div>
					<p>Google Calendar uses the alert time in your own settings. The other one is a file with an alert at {clock(t)}.</p>
				</div>
			{/if}
		{/if}
	</li>
{/snippet}

<div class="relative">
	<Falling />
	<Header />
	<main id="main" class="relative">
		<section class={["wrap top", { ready }]}>
			<div>
				<h1 class="display text-[clamp(34px,9vw,92px)] text-big">My Prep</h1>
				<p class="mt-3 text-intro max-w-[34ch] line" aria-live="polite">{line}</p>
				<div class="go"><Button onclick={toForm}>Plan something</Button><Button kind="line" href={resolve('drill/')}>Take a free test</Button></div>
				{#if openFree}<p class="mt-3 text-note">{openFree}</p>{/if}
			</div>
			<div class="card">
				<dl>
					<div class="streak"><dt>Day streak</dt><dd>{streak}</dd></div>
					<div><dt>Best streak</dt><dd>{best}</dd></div>
					<div><dt>Last 7 days</dt><dd>{week.reduce((n, d) => n + on(d), 0)}</dd></div>
				</dl>
				<div class="week" role="group" aria-label="What you finished each day">
					{#each week as d (d)}
						<button type="button" class={{ some: on(d) }} aria-pressed={d === shown} aria-label="{nameOf(d)}: {on(d)} finished" onclick={() => (picked = d)}><span>{date(d, { weekday: 'short' })}</span><b>{on(d)}</b></button>
					{/each}
				</div>
				<p class="mt-3 font-extrabold">{nameOf(shown)}: {on(shown)} finished</p>
				{#if on(shown)}<ul class="list">{#each list as [name, n] (name)}<li>{name}{n > 1 ? ` x${n}` : ''}</li>{/each}</ul>
				{:else}<p class="text-note">Tests you finish here, plans and topics you tick are all counted.</p>{/if}
			</div>
		</section>
		<Wave />

		<section class="pale relative">
			<div class="wrap relative pt-10 pb-14 lg:pt-16 lg:pb-24 parts">
				{#if blocked}<div class="wide"><Notice message={say.prep.blocked} live /></div>{/if}
				<div>
					<h2 class="display display-l">Plan it</h2>
					<form onsubmit={add} novalidate>
						<label class="what"><span>What will you do?</span><input bind:this={whatBox} bind:value={what} name="plan" maxlength={prepLimits.plan} placeholder="Like: 20 WAT words" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" /></label>
						<label><span>Day</span><input bind:this={dayBox} bind:value={day} name="day" type="date" min={ready ? today : undefined} /></label>
						<label><span>Time, if you want</span><input bind:this={timeBox} bind:value={time} name="time" type="time" /></label>
						{#if wrong}<div class="what"><Notice message={wrong} live /></div>{/if}
						<button class="add what">Add to my plan</button>
					</form>
					{#if removed}<p class="undo" role="status"><span>Removed: {removed.name}</span><button type="button" onclick={undo}>Undo</button></p>{/if}
					{#if open.length || doneToday.length}
						<ul class="tasks">{#each [...open, ...doneToday] as t (t.id)}{@render row(t)}{/each}</ul>
					{:else if ready}<div class="mt-7"><Notice message={say.prep.noPlans} /></div>{/if}
				</div>

				<div>
					<div class="flex items-baseline justify-between gap-4"><h2 class="display display-l" id="notes">Notes</h2><p class="text-note" role="status">{noteState === 'saving' ? 'Saving' : noteState === 'saved' ? 'Saved' : ''}</p></div>
					<textarea class="hand" aria-labelledby="notes" name="notes" bind:value={notes} oninput={typed} onblur={keep} maxlength={prepLimits.notes} placeholder="Anything you want to remember. It saves as you type." autocomplete="off" autocapitalize="sentences"></textarea>
				</div>

				<div class="wide">
					<div class="flex items-baseline justify-between gap-4"><h2 class="display display-l">Topics</h2><p class="text-intro font-extrabold">{covered} of {topics.length}</p></div>
					<div class="bar" aria-hidden="true"><i style:transform="scaleX({covered / topics.length})"></i></div>
					<p class="mt-3 text-note">Tick a topic when you feel ready to explain it to a friend.</p>
					<ul class="topics">
						{#each topics as t (t.id)}<li><label class="check"><input type="checkbox" checked={!!prep.topics[t.id]} onchange={(e) => tickTopic(t.id, e.currentTarget.checked)} /><span><b>{t.name}</b></span></label></li>{/each}
					</ul>
				</div>

				<div class="wide text-note max-w-[62ch]">
					<p>{say.prep.where} {say.prep.lost}</p>
					<p class="mt-2">This counts practice, not your chances. <a class="link" href={resolve('privacy/')}>Privacy</a></p>
					<button type="button" class="link min-h-11 mt-2" onclick={wipe}>Delete everything on this page</button>
				</div>
			</div>
		</section>
	</main>
</div>
<div class="pale"><Footer /></div>

<style>
	/* ---- The record ---- */
	.top { padding-top: 32px; padding-bottom: 78px; display: grid; gap: 20px; }
	.line { min-height: 3em; }
	.top :is(.line, .card) { visibility: hidden; }
	.ready :is(.line, .card) { visibility: visible; }
	.go { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; }
	.go > :global(.btn) { flex: 1 1 150px; padding-inline: 14px; }
	.card { min-width: 0; padding: 14px; border-radius: 18px; background: var(--sheet); color: var(--ink); box-shadow: 0 30px 46px -18px var(--shade); }
	dl { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 8px; }
	dl > div { display: flex; flex-direction: column-reverse; justify-content: space-between; gap: 6px; min-height: 84px; padding: 11px 12px 9px; border-radius: 12px; background: var(--paper); }
	dl .streak { background: var(--accent); color: var(--accent-ink); }
	dt { font-weight: 750; font-size: 14px; line-height: 1.15; }
	dd { font-weight: 900; font-size: 32px; letter-spacing: -0.05em; line-height: 0.9; font-variant-numeric: tabular-nums; }
	.streak dd { font-size: 44px; }
	.week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; margin-top: 8px; }
	.week button { display: grid; justify-items: center; gap: 3px; min-height: 58px; padding: 7px 0 5px; border: 2.5px solid transparent; border-radius: 10px; background: var(--paper); font-size: 13px; font-weight: 650; line-height: 1.1; }
	.week b { font-size: 19px; font-weight: 900; font-variant-numeric: tabular-nums; }
	.week .some { background: var(--accent); color: var(--accent-ink); }
	.week button:hover { border-color: var(--line); }
	.week [aria-pressed='true'], .week [aria-pressed='true']:hover { border-color: var(--ink); }
	.list { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; max-height: 190px; overflow-y: auto; }
	.list li { padding: 4px 10px; border-radius: 7px; background: var(--paper); font-size: var(--fs-note); font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }

	/* ---- Plans, notes, topics ---- */
	.parts { display: grid; gap: 48px; }
	.parts > div { min-width: 0; }
	form { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 12px 10px; margin-top: 16px; }
	.what { grid-column: 1 / -1; }
	form label span { display: block; margin-bottom: 4px; font-weight: 750; line-height: 1.3; }
	:is(form input, textarea) { width: 100%; background: var(--sheet); border: 2.5px solid var(--ink); border-radius: 9px; font-size: 17px; font-weight: 550; caret-color: var(--mark); }
	/* iPhones size date and time boxes on their own unless told not to. */
	form input { appearance: none; min-width: 0; height: 50px; padding: 8px 12px; text-align: left; }
	form input::-webkit-date-and-time-value { text-align: left; }
	::placeholder { color: inherit; opacity: 0.68; font-weight: 450; }
	.add { min-height: 52px; margin-top: 4px; border-radius: 9px; background: var(--btn); color: var(--btn-tx); font-weight: 800; font-size: 17px; transition: transform 0.35s var(--pop); }
	.add:active { transform: scale(0.97); }
	.undo { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 16px; padding: 4px 6px 4px 14px; border-radius: 9px; background: var(--line); font-weight: 650; }
	.undo span { min-width: 0; overflow-wrap: anywhere; }
	:is(.undo button, .tools button) { min-height: 44px; padding: 0 8px; font-weight: 750; text-decoration: underline; text-underline-offset: 4px; }
	.tasks { margin-top: 22px; border-top: 2px solid var(--line); }
	.tasks > li { padding-block: 8px; border-bottom: 2px solid var(--line); }
	.check { display: flex; align-items: center; gap: 13px; min-height: 48px; cursor: pointer; }
	.check span { min-width: 0; }
	.check b { display: block; font-weight: 750; font-size: 17px; line-height: 1.3; overflow-wrap: anywhere; }
	.check small { display: block; font-size: var(--fs-note); line-height: 1.35; }
	.check input { appearance: none; flex: none; display: grid; place-items: center; width: 28px; height: 28px; border: 2.5px solid var(--ink); border-radius: 7px; background: var(--sheet); cursor: pointer; }
	.check input::after { content: ''; width: 18px; height: 14px; background: currentColor; clip-path: polygon(12% 42%, 0 56%, 36% 100%, 100% 16%, 87% 4%, 35% 72%); transform: scale(0); transition: transform var(--t-small) var(--pop); }
	.check input:checked { background: var(--accent); color: var(--accent-ink); }
	.check input:checked::after { transform: none; }
	.done b { text-decoration: line-through; font-weight: 600; }
	.tools { display: flex; flex-wrap: wrap; gap: 0 8px; margin-left: 33px; font-size: var(--fs-note); }
	.alert { margin: 4px 0 8px 41px; padding: 12px 14px; border-radius: 12px; background: var(--sheet); font-size: var(--fs-note); line-height: 1.4; }
	.alert > div { display: flex; flex-wrap: wrap; gap: 8px; margin-block: 10px; }
	.alert :is(a, button) { display: inline-flex; align-items: center; min-height: 44px; padding: 4px 14px; border: 2.5px solid var(--ink); border-radius: 9px; font-weight: 750; }
	.alert :is(a, button):hover { background: var(--paper); }
	/* A ruled page. The lines move with the writing. */
	textarea { display: block; margin-top: 16px; height: 320px; padding: 8px 14px; line-height: 32px; resize: vertical; background: repeating-linear-gradient(transparent 0 30.5px, var(--line) 30.5px 32px) 0 8px / 100% 32px local, var(--sheet); overflow-wrap: anywhere; }
	textarea.hand { font-size: 18px; font-weight: 400; }
	.bar { height: 12px; margin-top: 12px; border-radius: 12px; background: var(--line); overflow: hidden; }
	.bar i { display: block; height: 100%; background: var(--ink); transform-origin: 0 50%; transition: transform var(--t-move) var(--ease); }
	.topics { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 158px), 1fr)); gap: 8px; margin-top: 14px; }
	.topics .check { min-height: 56px; height: 100%; gap: 10px; padding: 8px 11px; border-radius: 11px; background: var(--sheet); }
	.topics b { font-size: 16px; line-height: 1.2; overflow-wrap: break-word; }

	@media (min-width: 1000px) {
		.top { grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 56px; align-items: start; padding-top: 64px; padding-bottom: 92px; }
		.line { margin-top: 22px; }
		.go { margin-top: 24px; }
		.go > :global(.btn) { flex: none; padding-inline: 28px; }
		.card { padding: 22px; }
		dl > div { min-height: 112px; padding: 14px 16px 12px; }
		dt { font-size: 16px; } dd { font-size: 46px; } .streak dd { font-size: 68px; }
		.week { gap: 8px; } .week button { min-height: 68px; font-size: 15px; } .week b { font-size: 23px; }
		.parts { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 72px 56px; }
		.wide { grid-column: 1 / -1; }
		textarea { height: 420px; }
		.topics { grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 10px; }
	}
</style>
