/** The main pages, in the order of the menu. Phones show them in a bar at the bottom, laptops at the top (`ui/Header.svelte`). Five fit on a phone. */
export const menu = [
	{ to: '/', id: '/', name: 'Home', short: 'Home', icon: 'M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z' },
	{ to: 'tests/', id: '/tests', name: 'Tests', short: 'Tests', icon: 'M12 6.5a7 7 0 1 0 0 14a7 7 0 1 0 0-14M12 10v3.8l2.6 1.7M9.5 3h5' },
	{ to: 'piq/', id: '/piq', name: 'PIQ practice', short: 'PIQ', icon: 'M5.5 3.5h13v17h-13zM9 8.5h6M9 12h6M9 15.5h3.5' },
	{ to: 'qualities/', id: '/qualities', name: 'Motivation', short: 'Motivation', icon: 'M3 20.5l6.5-9.5 3.5 4.5 2.5-3 5.5 8zM9.5 11V3.5h6.5l-2 2.5 2 2.5H9.5' },
	{ to: 'plans/', id: '/plans', name: 'Plans', short: 'Plans', icon: 'M4 5.5h16v15H4zM4 10.5h16M8.5 3v4M15.5 3v4' }
] as const;
/** These two stay in the top bar on phones, where the bottom bar is full. The free set is the first thing to do. */
export const top = [
	{ to: 'drill/', id: '/drill', name: 'Free set' },
	{ to: 'news/', id: '/news', name: 'News' }
] as const;
/** Every page but Home, for the laptop menu and the footer. */
export const pages = [...top, ...menu.slice(1)];
