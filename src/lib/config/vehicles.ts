import type { ThemeId } from '#lib/theme/index.js';

/** The vehicle on the landing page, one per theme. Copy every figure from the maker or a government page, and give the page in `from`. */
export type Vehicle = {
	name: string;
	about: string;
	specs: readonly (readonly [label: string, value: string])[];
	source: string;
	from: string;
	/** Where the vehicle sits in its square picture, in percent: left, top, width, height. */
	box: readonly [number, number, number, number];
};

export const vehicles: Record<ThemeId, Vehicle> = {
	orange: {
		name: 'Rafale',
		about: 'Fighter jet with two engines. Flown by the Indian Air Force, made by Dassault in France.',
		specs: [['Top speed', 'Mach 1.8'], ['Wingspan', '10.9 m'], ['Length', '15.3 m'], ['Ceiling', '50,000 ft']],
		source: 'Dassault Aviation',
		from: 'https://www.dassault-aviation.com/en/defense/rafale/specifications-and-performance-data/',
		box: [6, 2, 88, 64]
	},
	blueberry: {
		name: 'INS Kolkata',
		about: 'Guided missile destroyer of the Indian Navy. Built in Mumbai, in service since 16 August 2014.',
		specs: [['Top speed', 'Over 30 knots'], ['Length', '164 m'], ['Full load', '7,400 tonnes'], ['Crew', '330']],
		source: 'Indian Navy',
		from: 'https://indiannavy.gov.in/content/ins-kolkata',
		box: [7, 24, 86, 34]
	},
	lemon: {
		name: 'Arjun Mk-I',
		about: 'Main battle tank of the Indian Army. Designed and built in India, in service since 2004.',
		specs: [['Main gun', '120 mm'], ['Top speed', '70 km/h'], ['Weight', '58.5 tonnes'], ['Crew', '4']],
		source: 'Armoured Vehicles Nigam Limited',
		from: 'https://avnl.co.in/products/mbt-arjun',
		box: [8, 11, 84, 48]
	},
	violet: {
		name: 'SWiFT',
		about: 'DRDO\'s stealth drone. It flies and lands on its own. A test aircraft, not in service.',
		specs: [['First flight', '1 July 2022'], ['Shape', 'Flying wing'], ['Engine', 'Small turbofan'], ['Body', 'Carbon composite']],
		source: 'Press Information Bureau',
		from: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1986788',
		box: [10, 20, 82, 32]
	}
};
