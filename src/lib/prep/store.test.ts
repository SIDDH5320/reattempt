import { expect, test } from 'vitest';
import { bestStreak, byDay, calendarFile, clearPrep, dayOf, dueAt, googleLink, logTest, readNotes, readPrep, saveNotes, savePrep, shift, streakOf, type Task } from './store';

const phone = (start: Record<string, string> = {}) => {
	const box = new Map(Object.entries(start));
	return () => ({ getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v), removeItem: (k: string) => void box.delete(k) });
};
const blocked = () => { throw new Error('blocked'); };
const at = (s: string) => +new Date(s);
const task = (x: Partial<Task> = {}): Task => ({ id: 'a', name: 'WAT practice', day: '2027-01-03', time: '15:00', done: 0, ...x });

test('finished tests, ticked plans and ticked topics land on the day they were finished', () => {
	const p = phone();
	logTest('WAT', at('2027-01-01T23:59'), p);
	logTest('SRT', at('2027-01-02T00:01'), p);
	savePrep({ ...readPrep(p), tasks: [task({ done: at('2027-01-02T09:00') }), task({ id: 'b' })], topics: { oir: at('2027-01-02T10:00'), gone: 5 } }, p);
	const days = byDay(readPrep(p), (id) => (id === 'oir' ? 'OIR' : undefined));
	expect(days.get('2027-01-01')?.map((d) => d.name)).toEqual(['WAT']);
	expect(days.get('2027-01-02')?.map((d) => d.name)).toEqual(['SRT', 'WAT practice', 'Topic: OIR']);
	expect(days.size).toBe(2);
});
test('a streak survives until today is over, then breaks', () => {
	const days = new Map(['2026-12-30', '2026-12-31', '2027-01-01', '2026-12-20'].map((d) => [d, 1]));
	expect(streakOf(days, '2027-01-01')).toBe(3);
	expect(streakOf(days, '2027-01-02')).toBe(3);
	expect(streakOf(days, '2027-01-03')).toBe(0);
	expect(bestStreak(days)).toBe(3);
	expect(bestStreak(new Map())).toBe(0);
});
test('days move across months and leap years', () => {
	expect(shift('2027-01-01', -1)).toBe('2026-12-31');
	expect(shift('2028-02-28', 1)).toBe('2028-02-29');
	expect(dayOf(at('2027-01-02T23:59:59'))).toBe('2027-01-02');
});
test('a plan with no time is due when its day ends', () => {
	expect(dueAt(task())).toBe(at('2027-01-03T15:00'));
	expect(dueAt(task({ time: '' }))).toBe(at('2027-01-04T00:00'));
});
test('damaged or blocked storage gives an empty page, and says when it cannot save', () => {
	const empty = { tests: [], tasks: [], topics: {} };
	for (const bad of ['nonsense', 'null', '5', '{"tests":5,"tasks":[{"id":1},null],"topics":{"x":"y"}}']) expect(readPrep(phone({ prep: bad }))).toEqual(empty);
	expect(readPrep(blocked)).toEqual(empty);
	expect(savePrep(empty, blocked)).toBe(false);
	expect(logTest('WAT', 1, blocked)).toBe(false);
});
test('notes are kept, and everything can be deleted', () => {
	const p = phone({ theme: 'lemon' });
	saveNotes('Read about the Navy', p);
	logTest('WAT', 1, p);
	expect(readNotes(p)).toBe('Read about the Navy');
	clearPrep(p);
	expect([readNotes(p), readPrep(p).tests, p().getItem('theme')]).toEqual(['', [], 'lemon']);
});
test('calendar links carry the plan, its time and its zone', () => {
	const url = new URL(googleLink(task({ name: 'WAT & SRT', time: '23:45' }), 30, 'Asia/Kolkata'));
	expect(url.searchParams.get('text')).toBe('WAT & SRT');
	expect(url.searchParams.get('dates')).toBe('20270103T234500/20270104T001500');
	expect(url.searchParams.get('ctz')).toBe('Asia/Kolkata');
});
test('the calendar file is safe for commas and long names, with an alert', () => {
	const name = 'Read, write; repeat '.repeat(4).trim();
	const file = calendarFile(task({ name }), 30, new Date('2027-01-02T10:00:00Z'));
	expect(file).toContain('DTSTART:20270103T150000\r\nDTEND:20270103T153000');
	expect(file).toContain('DTSTAMP:20270102T100000Z');
	expect(file).toContain('TRIGGER:PT0S');
	for (const line of file.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
	expect(file.replaceAll('\r\n ', '')).toContain(`SUMMARY:${name.replace(/[,;]/g, '\\$&')}`);
});
