/**
 * What My Prep remembers, in this browser only: finished tests, plans, ticked topics and notes. Never a test answer.
 * /privacy tells the student about it, so change that page if this changes.
 */
export type Task = { id: string; name: string; day: string; time: string; done: number };
export type Prep = { tests: { name: string; at: number }[]; tasks: Task[]; topics: Record<string, number> };
export type Done = { name: string; at: number };
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
type Where = () => Store;
const KEY = 'prep';
const NOTES = 'prep-notes';
const here: Where = () => localStorage;

const two = (n: number) => String(n).padStart(2, '0');
/** The calendar day on this phone, such as 2027-01-03. */
export const dayOf = (at: number | Date) => {
	const d = new Date(at);
	return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
};
/** A day as a date at noon, so a clock change never moves it to another day. */
export const dateOf = (day: string) => new Date(`${day}T12:00`);
export const shift = (day: string, by: number) => {
	const d = dateOf(day);
	d.setDate(d.getDate() + by);
	return dayOf(d);
};

const isTime = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x) && x > 0;
const isDay = (x: unknown): x is string => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x) && !Number.isNaN(+dateOf(x));
const list = (x: unknown): Record<string, unknown>[] => (Array.isArray(x) ? x.filter((i) => i && typeof i === 'object') : []);

/** Reads what is saved and drops anything damaged. Throws nothing: private mode gives an empty page. */
export function readPrep(store: Where = here): Prep {
	let saved: Record<string, unknown> = {};
	try {
		const raw: unknown = JSON.parse(store().getItem(KEY) ?? '{}');
		if (raw && typeof raw === 'object') saved = raw as Record<string, unknown>;
	} catch {
		// Private mode or a damaged value: start empty.
	}
	return {
		tests: list(saved.tests).flatMap((t) => (typeof t.name === 'string' && isTime(t.at) ? [{ name: t.name, at: t.at }] : [])),
		tasks: list(saved.tasks).flatMap((t) =>
			typeof t.id === 'string' && typeof t.name === 'string' && isDay(t.day)
				? [{ id: t.id, name: t.name, day: t.day, time: typeof t.time === 'string' && /^\d\d:\d\d$/.test(t.time) ? t.time : '', done: isTime(t.done) ? t.done : 0 }]
				: []
		),
		topics: Object.fromEntries(Object.entries(saved.topics && typeof saved.topics === 'object' ? saved.topics : {}).filter((e): e is [string, number] => isTime(e[1])))
	};
}
/** Gives back false when the browser refuses to save. */
function write(key: string, value: string, store: Where) {
	try {
		store().setItem(key, value);
		return true;
	} catch {
		return false;
	}
}
export const savePrep = (prep: Prep, store: Where = here) => write(KEY, JSON.stringify(prep), store);
export function readNotes(store: Where = here) {
	try {
		return store().getItem(NOTES) ?? '';
	} catch {
		return '';
	}
}
export const saveNotes = (text: string, store: Where = here) => write(NOTES, text, store);
export function clearPrep(store: Where = here) {
	try {
		store().removeItem(KEY);
		store().removeItem(NOTES);
		return true;
	} catch {
		return false;
	}
}
/** A test was finished: only its name and the time are kept. */
export function logTest(name: string, at = Date.now(), store: Where = here) {
	const prep = readPrep(store);
	return savePrep({ ...prep, tests: [...prep.tests, { name, at }] }, store);
}

/** Everything finished, on the day it was finished: tests, ticked plans and ticked topics. */
export function byDay(prep: Prep, topicName: (id: string) => string | undefined): Map<string, Done[]> {
	const all: Done[] = [
		...prep.tests,
		...prep.tasks.filter((t) => t.done).map((t) => ({ name: t.name, at: t.done })),
		...Object.entries(prep.topics).flatMap(([id, at]) => {
			const name = topicName(id);
			return name ? [{ name: `Topic: ${name}`, at }] : [];
		})
	];
	const days = new Map<string, Done[]>();
	for (const d of all.sort((a, b) => a.at - b.at)) days.set(dayOf(d.at), [...(days.get(dayOf(d.at)) ?? []), d]);
	return days;
}
/** Days in a row with something finished. Today still counts as open, so a streak is not lost before midnight. */
export function streakOf(days: { has: (day: string) => boolean }, today: string) {
	let day = days.has(today) ? today : shift(today, -1);
	let n = 0;
	for (; days.has(day); day = shift(day, -1)) n += 1;
	return n;
}
export const bestStreak = (days: Map<string, unknown>) => Math.max(0, ...[...days.keys()].map((d) => streakOf(days, d)));

/** The moment a plan is due. A plan with no time is due when its day ends. */
export const dueAt = (t: Pick<Task, 'day' | 'time'>) => +(t.time ? new Date(`${t.day}T${t.time}`) : new Date(`${shift(t.day, 1)}T00:00`));
export const inOrder = (a: Task, b: Task) => dueAt(a) - dueAt(b);

const stamp = (d: Date) => `${dayOf(d).replaceAll('-', '')}T${two(d.getHours())}${two(d.getMinutes())}00`;
const span = (t: Task, minutes: number) => [stamp(new Date(dueAt(t))), stamp(new Date(dueAt(t) + minutes * 60000))];
/** Opens Google Calendar with the plan filled in. The student still presses Save there. */
export const googleLink = (t: Task, minutes: number, zone = Intl.DateTimeFormat().resolvedOptions().timeZone) =>
	`https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: t.name, dates: span(t, minutes).join('/'), ctz: zone })}`;
/** A calendar file for iPhone, Outlook and others, with an alert at the time of the plan. */
export function calendarFile(t: Task, minutes: number, now = new Date()) {
	const [from, to] = span(t, minutes);
	const name = t.name.replace(/[\\;,]/g, '\\$&').replace(/\s+/g, ' ');
	// A line may hold 75 bytes, so a long name goes on in lines that start with a space.
	const summary = (`SUMMARY:${name}`.match(/.{1,18}/gu) ?? []).join('\r\n ');
	return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SSB practice//My Prep//EN', 'BEGIN:VEVENT', `UID:${t.id}@my-prep`,
		`DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${from}`, `DTEND:${to}`, summary,
		'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:My Prep', 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}
