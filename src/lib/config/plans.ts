/** Plan names are placeholders. Payments are not connected yet. */
export const plansOpen = false;

export const plans = [
	{ code: 'warm-up', name: 'WARM-UP', when: 'No date yet', price: 0, days: 0, pick: false, gets: ['2 mini drills', '1 PPDT and 1 GPE', '1 rapid-fire chain, 1 Lecturette card', 'Quick docs'] },
	{ code: 'josh', name: 'JOSH', when: 'This month', price: 99, days: 30, pick: false, gets: ['6 mini drills and 1 full set', '3 PPDTs and 1 GPE', '3 rapid-fire chains, 2 Lecturette cards', 'Full docs'] },
	{ code: 'high-josh', name: 'HIGH JOSH', when: 'In 1 to 2 months', price: 149, days: 60, pick: true, gets: ['6 mini drills and 2 full sets', '8 PPDTs and 3 GPEs', '10 rapid-fire chains, 5 Lecturette cards', 'Full docs with printable sheets'] },
	{ code: 'full-josh', name: 'FULL JOSH', when: 'Later, or trying again', price: 249, days: 120, pick: false, gets: ['6 mini drills and 3 full sets', '15 PPDTs and 6 GPEs', '20 rapid-fire chains, 10 Lecturette cards', 'Full docs with printable sheets', 'PIQ practice and mistake trends'] }
];
