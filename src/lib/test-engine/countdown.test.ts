import { expect, test } from 'vitest';
import { minutes, runner, shown } from './countdown';

const clock = () => {
	let t = 1_000_000;
	return { now: () => t, move: (s: number) => (t += s * 1000) };
};

test('one word: starts full and ends at zero', () => {
	const c = clock(), r = runner([15], c.now);
	expect(shown(r.at().left)).toBe(15);
	c.move(14.9);
	expect(shown(r.at().left)).toBe(1);
	expect(r.at().done).toBe(false);
	c.move(0.1);
	expect(r.at().done).toBe(true);
});
test('phone locked for a minute: time is over, never negative', () => {
	const c = clock(), r = runner([15], c.now);
	c.move(60);
	expect(r.at()).toEqual({ step: 1, left: 0, done: true });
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
test('paused: no time passes, and it carries on with the time that was left', () => {
	const c = clock(), r = runner([15, 15], c.now);
	c.move(20);
	r.pause();
	c.move(3600);
	expect(r.at()).toEqual({ step: 1, left: 10, done: false });
	r.resume();
	expect(r.at()).toEqual({ step: 1, left: 10, done: false });
	c.move(4);
	expect(r.at().left).toBe(6);
	r.pause();
	c.move(5);
	r.resume();
	c.move(6);
	expect(r.at().done).toBe(true);
});
test('phone clock turned back while paused: no extra time', () => {
	const c = clock(), r = runner([15], c.now);
	c.move(5);
	r.pause();
	c.move(-3600);
	r.resume();
	expect(r.at().left).toBe(10);
});
