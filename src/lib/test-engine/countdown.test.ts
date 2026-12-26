import { expect, test } from 'vitest';
import { countdown, shown } from './countdown';

const clock = () => {
	let t = 1_000_000;
	return { now: () => t, move: (s: number) => (t += s * 1000) };
};

test('starts full and ends at zero', () => {
	const c = clock(), d = countdown(15, c.now);
	expect(shown(d.left())).toBe(15);
	c.move(14.9);
	expect(shown(d.left())).toBe(1);
	expect(d.done()).toBe(false);
	c.move(0.1);
	expect(d.done()).toBe(true);
});
test('phone locked for a minute: time is over, never negative', () => {
	const c = clock(), d = countdown(15, c.now);
	c.move(60);
	expect(d.left()).toBe(0);
});
test('phone clock turned back: no extra time', () => {
	const c = clock(), d = countdown(15, c.now);
	c.move(10);
	expect(d.left()).toBe(5);
	c.move(-3600);
	expect(d.left()).toBe(5);
});
