import { expect, test } from 'vitest';
import { foldersOf } from './folders.js';
import { freeSet, plans } from './plans.js';

const totals = (code: string) => Object.fromEntries(foldersOf(plans.find((p) => p.code === code)!).map((f) => [f.name, f.total]));

test('the free folders hold the free set and nothing else', () => {
	const free = totals('warm-up');
	for (const f of freeSet) expect(free[f.name]).toBe(f.count);
	expect(Object.values(free).reduce((a, b) => a + b, 0)).toBe(freeSet.reduce((n, f) => n + f.count, 0));
});

test('paid folders add the free set, mini drills and full sets', () => {
	expect(totals('josh')).toEqual({ WAT: 155, SRT: 125, TAT: 19, SD: 1, PPDT: 3, GPE: 1, Lecturette: 2, 'Rapid-fire': 3 });
	expect(totals('full-josh')).toEqual({ WAT: 275, SRT: 245, TAT: 43, SD: 3, PPDT: 15, GPE: 6, Lecturette: 10, 'Rapid-fire': 20 });
});

test('an empty folder says which plan fills it', () => {
	const empty = foldersOf(plans[0]).filter((f) => !f.total);
	expect(empty.map((f) => f.name)).toEqual(['SD', 'GPE', 'Lecturette', 'Rapid-fire']);
	for (const f of empty) expect(f.from).toBe('JOSH, ₹99');
});

test('My Prep is in every paid plan and not in the free one', () => {
	for (const p of plans) expect(p.extras.includes('prep')).toBe(p.price > 0);
});
