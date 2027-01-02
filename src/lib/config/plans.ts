/** Plan names are placeholders. Payments are not connected yet. */
export const plansOpen = false;

/** Everything in the free plan. Fewer questions, but every answer is marked and written again. */
export const freeSet = [
	{ name: 'TAT', count: 1, unit: 'picture' },
	{ name: 'WAT', count: 5, unit: 'words' },
	{ name: 'SRT', count: 5, unit: 'situations' },
	{ name: 'PPDT', count: 1, unit: 'hazy picture' }
];
/** 1 TAT 4:30, 5 WAT 1:15, 5 SRT 2:30, 1 PPDT 6:30. Change it when the set or a timing changes. */
export const freeMinutes = 15;
export const freeLine = freeSet.map((t) => `${t.count} ${t.name}`).join(', ');

/** What the paid plans count, in the order shown. */
export const kinds = [
	{ id: 'mini', name: 'Mini drills' },
	{ id: 'full', name: 'Full sets' },
	{ id: 'ppdt', name: 'PPDT' },
	{ id: 'gpe', name: 'GPE' },
	{ id: 'rapid', name: 'Rapid-fire' },
	{ id: 'talk', name: 'Lecturette' }
] as const;
type Counts = Record<(typeof kinds)[number]['id'], number>;

/** What one mini drill and one full set hold. The folders on Home multiply these. */
export const inside: Record<'mini' | 'full', Record<string, number>> = {
	mini: { WAT: 15, SRT: 10, TAT: 1 },
	full: { WAT: 60, SRT: 60, TAT: 12, SD: 1 }
};
export const setNotes = [
	`A mini drill is ${inside.mini.WAT} WAT words, ${inside.mini.SRT} SRT situations and ${inside.mini.TAT} TAT picture, about 13 minutes.`,
	`A full set is ${inside.full.WAT} WAT words, ${inside.full.SRT} SRT situations, ${inside.full.TAT} TAT pictures and the Self Description.`
];

/** PIQ practice, weekly news and My Prep are open to everyone until the plans open. My Prep is for every paid plan, never the free one (Siddh, 2027-01-02). */
export const openFree = plansOpen ? '' : 'It is open today, and free for everyone until the plans open.';

/** What the higher plans add besides practice. `to` is the page of the ones that are built. */
export const extras = [
	{ id: 'prep', name: 'My Prep', to: 'prep/', long: 'My Prep', note: `My Prep shows what you finished each day and your streak, and keeps your practice plans, topics and notes. It is saved only in your own browser. ${openFree}` },
	{ id: 'news', name: 'Weekly news', to: 'news/', long: 'weekly news notes', note: `Weekly news is short notes on Indian and world news, each with its source and a question to help you form your own view. ${openFree}` },
	{ id: 'piq', name: 'PIQ practice', to: 'piq/', long: 'PIQ practice', note: `PIQ is the Personal Information Questionnaire you fill in at SSB. You fill a practice form, then see the kind of questions each box can lead to. It is practice, not a prediction. ${openFree}` },
	{ id: 'trends', name: 'Mistake trends', to: '', long: 'mistake trends', note: '' }
] as const;
type Extra = (typeof extras)[number]['id'];

export type Plan = {
	code: string; name: string; when: string; price: number; days: number; pick: boolean;
	counts: Counts; docs: string; extras: Extra[];
};
export const plans: Plan[] = [
	{ code: 'warm-up', name: 'WARM-UP', when: 'No date yet', price: 0, days: 0, pick: false, counts: { mini: 0, full: 0, ppdt: 1, gpe: 0, rapid: 0, talk: 0 }, docs: 'Quick', extras: [] },
	{ code: 'josh', name: 'JOSH', when: 'This month', price: 99, days: 30, pick: false, counts: { mini: 6, full: 1, ppdt: 3, gpe: 1, rapid: 3, talk: 2 }, docs: 'Full', extras: ['prep'] },
	{ code: 'high-josh', name: 'HIGH JOSH', when: 'In 1 to 2 months', price: 149, days: 60, pick: true, counts: { mini: 6, full: 2, ppdt: 8, gpe: 3, rapid: 10, talk: 5 }, docs: 'Full + sheets', extras: ['prep', 'news', 'piq'] },
	{ code: 'full-josh', name: 'FULL JOSH', when: 'Later, or trying again', price: 249, days: 120, pick: false, counts: { mini: 6, full: 3, ppdt: 15, gpe: 6, rapid: 20, talk: 10 }, docs: 'Full + sheets', extras: ['prep', 'news', 'piq', 'trends'] }
];
export const priceOf = (p: Plan) => (p.price ? `₹${p.price}` : 'Free');
