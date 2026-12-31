/**
 * How many times each free test was finished on this phone. Only the number is kept, never an answer.
 * /privacy tells the student about it, so change that page if this changes.
 */
export type Tries = Record<string, number>;
type Store = Pick<Storage, 'getItem' | 'setItem'>;
const KEY = 'tries';

export function readTries(store: () => Store = () => localStorage): Tries {
	try {
		const saved: unknown = JSON.parse(store().getItem(KEY) ?? '{}');
		if (!saved || typeof saved !== 'object') return {};
		return Object.fromEntries(Object.entries(saved).filter(([, n]) => Number.isInteger(n) && n > 0));
	} catch {
		// Private mode or a damaged value: start from zero.
		return {};
	}
}

/** Adds one finished try and gives back the new counts. `known` is what this page already counted. */
export function addTry(id: string, known: Tries, store: () => Store = () => localStorage): Tries {
	const saved = readTries(store);
	const next = { ...known, ...saved, [id]: Math.max(known[id] ?? 0, saved[id] ?? 0) + 1 };
	try {
		store().setItem(KEY, JSON.stringify(next));
	} catch {
		// Private mode: the count still works for this visit.
	}
	return next;
}
