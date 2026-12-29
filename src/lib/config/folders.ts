import { rounds } from './drill.js';
import { freeSet, inside, kinds, plans, priceOf, type Plan } from './plans.js';
import { tests } from './tests.js';

/** One pile of papers in a folder: its name, whether it is more than one paper, and what is on it. */
export type Pile = { name: string; many: boolean; holds: string; state: string; test?: string };
export type Folder = { name: string; total: number; unit: string; piles: Pile[]; from: string };

/** What is counted in each folder: one, many. */
const units: Record<string, [string, string]> = {
	WAT: ['word', 'words'], SRT: ['situation', 'situations'], TAT: ['picture', 'pictures'], SD: ['write-up', 'write-ups'],
	PPDT: ['hazy picture', 'hazy pictures'], GPE: ['map problem', 'map problems'], Lecturette: ['topic card', 'topic cards'], 'Rapid-fire': ['round', 'rounds']
};
/** Tests that a plan counts on their own, outside the mini drills and full sets. */
const alone: Record<string, (typeof kinds)[number]['id']> = { PPDT: 'ppdt', GPE: 'gpe', Lecturette: 'talk', 'Rapid-fire': 'rapid' };
const open = new Map<string, string>(rounds.map((r) => [r.name, r.id]));
const later = 'Being prepared';

function pack(name: string, plan: Plan) {
	const say = (n: number) => `${n} ${units[name][n === 1 ? 0 : 1]}`;
	const piles: Pile[] = [];
	const free = freeSet.find((f) => f.name === name)?.count ?? 0;
	if (free) piles.push({ name: 'Free set', many: false, holds: say(free), state: open.has(name) ? 'Open now' : 'Waiting for its picture', test: open.get(name) });
	let total = free;
	for (const [id, one, many] of [['mini', 'mini drill', 'mini drills'], ['full', 'full set', 'full sets']] as const) {
		const each = inside[id][name] ?? 0, copies = plan.counts[id];
		if (!each || !copies) continue;
		piles.push({ name: copies === 1 ? `1 ${one}` : `${copies} ${many}`, many: copies > 1, holds: `${say(each)}${copies === 1 ? '' : ' each'}`, state: later });
		total += each * copies;
	}
	// The plan's PPDT count already includes the free one.
	const extra = alone[name] ? plan.counts[alone[name]] - free : 0;
	if (extra > 0) {
		piles.push({ name: free ? 'More practice' : 'Practice', many: extra > 1, holds: say(extra), state: later });
		total += extra;
	}
	return { total, piles };
}

/** The eight folders of a plan. `from` is the first plan that fills an empty one. */
export const foldersOf = (plan: Plan): Folder[] =>
	tests.map(({ name }) => {
		const { total, piles } = pack(name, plan);
		const first = plans.find((p) => pack(name, p).total);
		return { name, total, unit: units[name][total === 1 ? 0 : 1], piles, from: first ? `${first.name}, ${priceOf(first)}` : '' };
	});
