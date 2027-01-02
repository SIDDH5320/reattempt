<script lang="ts">
	import { flushSync } from 'svelte';
	import { beforeNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { maxLetters, parts, questionsFor } from '#lib/config/piq.js';
	import { site } from '#lib/config/site.js';
	import { say } from '#lib/messages/index.js';
	import { logTest } from '#lib/prep/store.js';
	import Button from '#lib/ui/Button.svelte';
	import Falling from '#lib/ui/Falling.svelte';
	import Footer from '#lib/ui/Footer.svelte';
	import Header from '#lib/ui/Header.svelte';
	import Notice from '#lib/ui/Notice.svelte';
	import Seo from '#lib/ui/Seo.svelte';

	type Screen = 'start' | 'fill' | 'list' | 'aloud' | 'done';
	let screen = $state<Screen>('start');
	let at = $state(0);
	let turn = $state(0);
	let answers = $state<Record<string, string>>({});
	let nudge = $state(false);
	let heading = $state<HTMLElement>();

	const part = $derived(parts[at]);
	const filled = $derived(Object.values(answers).some((a) => a.trim()));
	const asked = $derived(questionsFor(answers));
	const all = $derived(asked.flatMap((q) => q.asks.map((ask) => ({ from: q.from, ask }))));

	function go(next: Screen, n = 0) {
		flushSync(() => {
			screen = next;
			nudge = false;
			if (next === 'fill') at = n;
			if (next === 'aloud') turn = n;
		});
		scrollTo(0, 0);
		heading?.focus();
	}
	function forward() {
		if (at < parts.length - 1) return go('fill', at + 1);
		if (!filled) return void (nudge = true);
		go('list');
	}
	/** The last question is done: My Prep counts it for today. */
	function finish() {
		logTest('PIQ practice');
		go('done');
	}
	/** Enter goes to the next box, and to the next part after the last one. */
	function enter(e: KeyboardEvent) {
		if (e.key !== 'Enter' || e.isComposing) return;
		e.preventDefault();
		const boxes = [...document.querySelectorAll<HTMLInputElement>('main input')];
		const next = boxes[boxes.indexOf(e.currentTarget as HTMLInputElement) + 1];
		if (next) next.focus();
		else forward();
	}
	// Nothing is saved, so ask before the student loses the form.
	beforeNavigate((nav) => {
		if (!filled) return;
		if (nav.type === 'leave' || !confirm('Leave this form? What you wrote is not saved, so it will be gone.')) nav.cancel();
	});
</script>

<Seo title="PIQ practice: fill the form, see the questions | {site.name}" description="Fill a practice PIQ form, then see the kind of questions each box can lead to. Practice, not a prediction." path="/piq/" />

<div class={["relative min-h-svh pb-12", { pale: screen !== 'start' && screen !== 'aloud' }]}>
	{#if screen === 'start'}<Falling />{/if}
	{#if screen === 'start' || screen === 'list' || screen === 'done'}<Header />{/if}
	<main id="main" class={["relative mx-auto w-full max-w-[640px] px-[18px]", screen === 'fill' || screen === 'aloud' ? "pt-6" : "pt-8"]}>
		{#if screen === 'start'}
			<h1 bind:this={heading} tabindex="-1" class="display text-[clamp(34px,9vw,84px)] text-big outline-none">Your life, in small boxes</h1>
			<p class="mt-6 text-intro">The PIQ is the Personal Information Questionnaire you fill in at SSB. Fill a short practice version here, then see what each box can make them ask.</p>
			<p class="mt-3">{say.piq.promise}</p>
			<div class="act"><Button onclick={() => go('fill')} arrow>Fill the form</Button></div>
			<p class="mt-5 text-note">{say.piq.noIds} The real form has more boxes, so follow the one you are given.</p>
		{:else if screen === 'fill'}
			<p class="top"><span>PIQ practice</span><span>Part {at + 1} of {parts.length}</span></p>
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mt-2">{part.title}</h1>
			<p class="mt-2 text-note">{part.note}</p>
			<div class="boxes">
				{#each part.boxes as b (b.id)}
					<label><span>{b.label}</span><input bind:value={answers[b.id]} maxlength={maxLetters} placeholder="Like: {b.eg}" autocomplete="off" autocapitalize="sentences" enterkeyhint="next" onkeydown={enter} /></label>
				{/each}
			</div>
			{#if nudge && !filled}<div class="mt-6"><Notice message={say.piq.empty} live /></div>{/if}
			<div class="act two near"><Button kind="line" onclick={() => (at ? go('fill', at - 1) : go('start'))}>Back</Button><Button onclick={forward}>{at < parts.length - 1 ? 'Next part' : 'See what they may ask'}</Button></div>
			<p class="mt-5 text-note">Leave a box empty if it does not apply. {say.piq.noIds}</p>
		{:else if screen === 'list'}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none">Be ready for these</h1>
			<p class="mt-3">{say.piq.scared}</p>
			<dl class="mt-6">
				{#each asked as q (q.id)}<div><dt class={{ blank: q.blank }}>{q.from}</dt>{#each q.asks as a (a)}<dd>{a}</dd>{/each}</div>{/each}
			</dl>
			<div class="act"><Button onclick={() => go('aloud')}>Practise these aloud</Button><Button kind="line" onclick={() => go('fill')}>Change the form</Button></div>
			<p class="mt-5 text-note">{say.piq.notPrediction}</p>
		{:else if screen === 'aloud'}
			<p class="top"><span>Say it aloud</span><span>{turn + 1} of {all.length}</span></p>
			<p class="from">{all[turn].from}</p>
			<h1 bind:this={heading} tabindex="-1" class="display ask text-big outline-none">{all[turn].ask}</h1>
			<div class="act two"><Button kind="line" onclick={() => (turn ? go('aloud', turn - 1) : go('list'))}>Back</Button><Button onclick={() => (turn < all.length - 1 ? go('aloud', turn + 1) : finish())}>{turn < all.length - 1 ? 'Next question' : 'Finish'}</Button></div>
			<p class="mt-5 text-note">Nothing is recorded. <button type="button" class="link min-h-11" onclick={() => go('list')}>See the whole list</button></p>
		{:else}
			<h1 bind:this={heading} tabindex="-1" class="display display-l outline-none mb-6">That was the form talking</h1>
			<Notice message={say.piq.done} />
			<div class="act"><Button onclick={() => go('aloud')}>Go through them again</Button><Button kind="line" onclick={() => go('fill')}>Change the form</Button></div>
			<p class="mt-5 text-note">{say.piq.notPrediction} Nothing you wrote was saved. That you finished is counted in <a class="link" href={resolve('prep/')}>My Prep</a>.</p>
		{/if}
	</main>
</div>
{#if screen !== 'fill' && screen !== 'aloud'}<Footer />{/if}

<style>
	.top { display: flex; justify-content: space-between; gap: 12px; font-weight: 700; font-size: var(--fs-note); }
	.act { margin-top: 30px; display: grid; gap: 12px; }
	.two { grid-template-columns: auto 1fr; }
	.near { margin-top: 18px; }
	.boxes { display: grid; gap: 12px; margin-top: 16px; }
	@media (min-width: 700px) { .boxes { grid-template-columns: 1fr 1fr; align-items: end; gap: 20px 16px; } }
	label span { display: block; margin-bottom: 4px; line-height: 1.3; font-weight: 750; }
	input { width: 100%; min-height: 48px; padding: 8px 14px; border: 2.5px solid var(--ink); border-radius: 9px; background: var(--sheet); font-size: 17px; font-weight: 550; caret-color: var(--mark); }
	input::placeholder { color: inherit; opacity: 0.68; font-weight: 450; }
	dl > div { padding-block: 14px; border-top: 2px solid var(--line); }
	dt { font-weight: 850; font-size: var(--fs-title); line-height: 1.25; overflow-wrap: anywhere; }
	.blank { font-weight: 650; font-size: var(--fs-text); }
	dd { margin-top: 6px; }
	.from { margin-top: 48px; font-size: var(--fs-intro); font-weight: 750; overflow-wrap: anywhere; }
	.ask { margin-top: 10px; min-height: 5em; font-size: clamp(30px, 8.4vw, 60px); }
</style>
