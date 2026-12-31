import { expect, test } from 'vitest';
import { addTry, readTries } from './tries';

const phone = (value: string | null = null) => {
	const store = { getItem: () => value, setItem: (_: string, v: string) => void (value = v) };
	return () => store;
};

test('counts each test on its own and remembers it', () => {
	const p = phone();
	expect(readTries(p)).toEqual({});
	addTry('wat', {}, p);
	addTry('wat', readTries(p), p);
	addTry('srt', readTries(p), p);
	expect(readTries(p)).toEqual({ wat: 2, srt: 1 });
});
test('a damaged value counts as no tries', () => {
	for (const bad of ['nonsense', 'null', '5', '{"wat":"x","srt":-1}']) expect(readTries(phone(bad))).toEqual({});
});
test('private mode: the count still works for this visit', () => {
	const blocked = () => { throw new Error('blocked'); };
	expect(addTry('wat', { wat: 1 }, blocked)).toEqual({ wat: 2 });
});
