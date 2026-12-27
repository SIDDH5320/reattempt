import { expect, test } from 'vitest';
import { countdown, minutes, runner, shown } from './countdown';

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

test('minutes are written with two digits', () => {
	expect(minutes(150)).toBe('2:30');
	expect(minutes(64.2)).toBe('1:05');
	expect(minutes(0)).toBe('0:00');
});
test('five words: each gets 15 seconds, then the round ends', () => {
	const c = clock(), r = runner([15, 15, 15, 15, 15], c.now);
	expect(r.at()).toEqual({ step: 0, left: 15, done: false });
	c.move(15);
	expect(r.at()).toEqual({ step: 1, left: 15, done: false });
	c.move(59);
	expect(r.at()).toEqual({ step: 4, left: 1, done: false });
	c.move(1);
	expect(r.at().done).toBe(true);
});
test('phone locked for 40 seconds: the round moves on by itself', () => {
	const c = clock(), r = runner([15, 15, 15, 15, 15], c.now);
	c.move(40);
	expect(r.at()).toEqual({ step: 2, left: 5, done: false });
});
test('finishing a story early starts the next step with its full time', () => {
	const c = clock(), r = runner([30, 240, 60], c.now);
	c.move(100);
	expect(r.at()).toEqual({ step: 1, left: 170, done: false });
	r.skip();
	expect(r.at()).toEqual({ step: 2, left: 60, done: false });
	c.move(10);
	expect(r.at().left).toBe(50);
	r.skip();
	expect(r.at().done).toBe(true);
	r.skip();
	expect(r.at().done).toBe(true);
});
test('phone clock turned back during a round: no extra time', () => {
	const c = clock(), r = runner([15, 15], c.now);
	c.move(20);
	r.at();
	c.move(-3600);
	expect(r.at()).toEqual({ step: 1, left: 10, done: false });
});
