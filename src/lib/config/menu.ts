/** The main pages, in the order of the menu. Phones open them from the side, laptops show them at the top (`ui/Header.svelte`). The footer uses the same list. */
export const menu = [
	{ to: '/', id: '/', name: 'Home', icon: 'M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z' },
	{ to: 'drill/', id: '/drill', name: 'Free set', icon: 'M4 20.5l1-4.5L16.5 4.5l3.5 3.5L8.5 19.5zM14 7l3.5 3.5' },
	{ to: 'tests/', id: '/tests', name: 'Tests', icon: 'M12 6.5a7 7 0 1 0 0 14a7 7 0 1 0 0-14M12 10v3.8l2.6 1.7M9.5 3h5' },
	{ to: 'prep/', id: '/prep', name: 'My Prep', icon: 'M4 4.5h16v15.5H4zM8 12.5l2.8 2.8L16 9.5' },
	{ to: 'piq/', id: '/piq', name: 'PIQ practice', icon: 'M5.5 3.5h13v17h-13zM9 8.5h6M9 12h6M9 15.5h3.5' },
	{ to: 'news/', id: '/news', name: 'News', icon: 'M3.5 5h13v14.5h-13zM16.5 9h4v8.5a2 2 0 0 1-4 0M7 9h6M7 12.5h6M7 16h3.5' },
	{ to: 'qualities/', id: '/qualities', name: 'Motivation', icon: 'M3 20.5l6.5-9.5 3.5 4.5 2.5-3 5.5 8zM9.5 11V3.5h6.5l-2 2.5 2 2.5H9.5' },
	{ to: 'plans/', id: '/plans', name: 'Plans', icon: 'M4 5.5h16v15H4zM4 10.5h16M8.5 3v4M15.5 3v4' }
] as const;
/** Every page but Home, for the laptop menu and the footer. */
export const pages = menu.slice(1);
