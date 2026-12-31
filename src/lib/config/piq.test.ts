import { expect, test } from 'vitest';
import { parts, questionsFor } from './piq.js';

const boxes = parts.flatMap((p) => p.boxes);

test('every box has its own id', () => {
	expect(new Set(boxes.map((b) => b.id)).size).toBe(boxes.length);
});

test('a filled box brings its questions, with the student\'s own words', () => {
	const games = questionsFor({ games: '  Football ' }).find((q) => q.id === 'games');
	expect(games).toEqual({ id: 'games', from: 'Football', blank: false, asks: boxes.find((b) => b.id === 'games')!.asks });
});

test('a blank box is asked about only when it has a question for that', () => {
	const asked = questionsFor({ job: '   ' });
	expect(asked.map((q) => q.id)).toEqual(boxes.filter((b) => b.empty).map((b) => b.id));
	expect(asked.every((q) => q.blank)).toBe(true);
});
