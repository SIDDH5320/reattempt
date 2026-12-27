<script lang="ts" module>
	export type Person = { x: number; y: number; sex: 'M' | 'F' | 'P'; age: number; mood: '+' | '0' | '-' };
</script>

<script lang="ts">
	/** The PPDT character box: tap where a person was, then set sex, age and mood. One of them is the main character. */
	let { people = $bindable([]), hero = $bindable(0) }: { people?: Person[]; hero?: number } = $props();
	let now = $state(0);
	const person = $derived(people[now]);

	function place(e: MouseEvent) {
		if (people.length >= 8) return;
		const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
		// A keyboard press has no position, so the person goes to the middle.
		const [x, y] = e.detail ? [(e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height] : [0.5, 0.5];
		people.push({ x: Math.min(0.93, Math.max(0.07, x)), y: Math.min(0.84, Math.max(0.16, y)), sex: 'M', age: 24, mood: '+' });
		now = people.length - 1;
	}
	function remove() {
		people.splice(now, 1);
		hero = hero === now ? 0 : hero > now ? hero - 1 : hero;
		now = Math.max(0, now - 1);
	}
</script>

<div class="field">
	<button class="area" type="button" onclick={place} aria-label="Add a person"></button>
	{#each people as p, i (i)}
		<button type="button" class={["who hand", { on: i === now, hero: i === hero }]} style="left:{p.x * 100}%;top:{p.y * 100}%" onclick={() => (now = i)} aria-label="Person {i + 1}, {p.sex}, {p.age}, mood {p.mood}{i === hero ? ', main character' : ''}">{p.sex}<br />{p.age}<br />{p.mood}</button>
	{/each}
</div>
{#if person}
	<div class="row"><span>Sex</span>{#each ['M', 'F', 'P'] as const as s (s)}<button type="button" aria-pressed={person.sex === s} onclick={() => (person.sex = s)}>{s}</button>{/each}</div>
	<div class="row"><span>Age</span><button type="button" aria-label="Younger" onclick={() => (person.age = Math.max(1, person.age - 1))}>-</button><b>{person.age}</b><button type="button" aria-label="Older" onclick={() => (person.age = Math.min(90, person.age + 1))}>+</button></div>
	<div class="row"><span>Mood</span>{#each ['+', '0', '-'] as const as m (m)}<button type="button" aria-pressed={person.mood === m} aria-label={{ '+': 'Positive', '0': 'Neutral', '-': 'Negative' }[m]} onclick={() => (person.mood = m)}>{m}</button>{/each}</div>
	<div class="two"><button type="button" aria-pressed={hero === now} onclick={() => (hero = now)}>Main character</button><button type="button" onclick={remove}>Remove</button></div>
	<p>P means you could not tell.</p>
{:else}
	<p>Tap where each person was.</p>
{/if}

<style>
	.field { position: relative; height: clamp(170px, 32svh, 300px); border: 2.5px solid var(--ink); border-radius: 9px; background: var(--sheet); overflow: hidden; }
	.area { position: absolute; inset: 0; width: 100%; height: 100%; }
	.area:focus-visible { outline-offset: -6px; }
	.who { position: absolute; min-width: 44px; padding: 4px 8px; line-height: 1.12; font-size: 18px; text-align: center; transform: translate(-50%, -50%); border-radius: 40px; border: 2px solid transparent; }
	.who.on { background: var(--line); }
	.who.hero { border-color: var(--ink); }
	.row, .two { display: grid; gap: 8px; margin-top: 8px; align-items: center; }
	.row { grid-template-columns: 52px repeat(3, 1fr); font-weight: 700; }
	.two { grid-template-columns: 1fr 1fr; }
	:is(.row, .two) button { min-height: 44px; border: 2.5px solid var(--ink); border-radius: 9px; font-weight: 800; }
	:is(.row, .two) button[aria-pressed='true'] { background: var(--btn); color: var(--btn-tx); border-color: var(--btn); }
	.row b { text-align: center; font-size: 20px; }
	p { margin-top: 8px; font-size: 15.5px; }
</style>
