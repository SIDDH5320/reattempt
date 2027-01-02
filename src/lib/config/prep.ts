/**
 * My Prep, on /prep/. Topics to tick off: the same 14 subjects as the docs in docs/product.md.
 * `id` is what the browser remembers, so never change one. Names can change freely.
 */
export const topics = [
	{ id: 'days', name: '5 days of SSB' },
	{ id: 'oir', name: 'OIR' },
	{ id: 'ppdt', name: 'PPDT' },
	{ id: 'tat', name: 'TAT' },
	{ id: 'wat', name: 'WAT' },
	{ id: 'srt', name: 'SRT' },
	{ id: 'sd', name: 'Self Description' },
	{ id: 'gd', name: 'Group discussion' },
	{ id: 'gpe', name: 'GPE' },
	{ id: 'talk', name: 'Lecturette' },
	{ id: 'ground', name: 'Ground tasks' },
	{ id: 'piq', name: 'PIQ' },
	{ id: 'interview', name: 'Interview' },
	{ id: 'conference', name: 'Conference' }
];
/** Longest plan name and longest note, in letters. */
export const prepLimits = { plan: 80, notes: 10000 };
/** How long a plan takes in the phone's calendar. */
export const planMinutes = 30;
