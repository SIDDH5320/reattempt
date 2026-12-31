import { expect, test } from 'vitest';
import { weeks } from './news.js';

const notes = weeks.flatMap((w) => w.groups.flatMap((g) => g.notes));

test('weeks run from newest to oldest, each once', () => {
	const ids = weeks.map((w) => w.id);
	expect(ids).toEqual([...new Set(ids)].sort().reverse());
});

test('every note has a question and a source link', () => {
	for (const n of notes) {
		expect(n.ask).toMatch(/\?$/);
		expect(n.sources.length).toBeGreaterThan(0);
		for (const s of n.sources) expect(s.url).toMatch(/^https:\/\//);
	}
});

test('notes use only characters the font has', () => {
	for (const n of notes) expect(n.title + n.text + n.ask + n.sources.map((s) => s.name).join('')).toMatch(/^[\x20-\x7e₹]+$/);
});
