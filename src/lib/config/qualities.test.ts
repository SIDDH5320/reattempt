import { expect, test } from 'vitest';
import { qualities } from './qualities.js';
import { motto, mottos, quotes } from './quotes.js';

test('there are 15 different qualities in four groups', () => {
	expect(qualities.map((g) => g.list.length)).toEqual([4, 3, 5, 3]);
	expect(new Set(qualities.flatMap((g) => g.list.map((q) => q.name))).size).toBe(15);
});

test('every quote has a source, and only characters the font holds', () => {
	for (const q of [motto, ...quotes, ...mottos]) expect(q.source.url).toMatch(/^https:\/\//);
	expect(JSON.stringify([qualities, motto, quotes, mottos])).toMatch(/^[ -~–‘’“”…·]+$/);
});
