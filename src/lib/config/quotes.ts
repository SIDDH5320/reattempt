/**
 * The Chetwode motto and the quotes on /qualities. English only.
 * Copy a quote word for word from the page in `source.url`, and open that page before adding one. Many army quotes online
 * are changed or given to the wrong person. No source, no quote. If tellings differ, say so in `note`.
 */
type Source = { name: string; url: string };

/** Three lines, most important first. The page sets them in falling sizes. */
export const motto: { lines: string[]; by: string; when: string; source: Source } = {
	lines: [
		'The safety, honour and welfare of your country come first, always and every time.',
		'The honour, welfare and comfort of the men you command come next.',
		'Your own ease, comfort and safety come last, always and every time.'
	],
	by: 'Field Marshal Sir Philip Chetwode',
	when: 'Speaking to the first cadets of the Indian Military Academy, 10 December 1932. The academy later took these lines as its credo.',
	source: { name: 'Full speech, Scholar Warrior journal', url: 'https://archive.claws.co.in/images/journals_doc/SW%20J.172-175.pdf' }
};

export const quotes: { text: string; by: string; when: string; note?: string; source: Source }[] = [
	{
		text: 'The enemy is only 50 yards from us. We are heavily outnumbered. We are under devastating fire. I shall not withdraw an inch but will fight to the last man and the last round.',
		by: 'Major Somnath Sharma, Param Vir Chakra', when: 'His last message, Budgam, 3 November 1947',
		source: { name: 'New India Samachar, Government of India', url: 'https://newindiasamachar.pib.gov.in/archive/Jan2/english/files/basic-html/page36.html' }
	},
	{
		text: 'Moral courage is the ability to distinguish right from wrong and having done so, to say so, irrespective of the consequences to you.',
		by: 'Field Marshal Sam Manekshaw', when: 'From his talk on leadership',
		source: { name: 'Indian Defence Review', url: 'https://indiandefencereview.com/interviews/leadership-in-the-21st-century-sam-manekshaw-mc/' }
	},
	{
		text: 'No, Sir, I will not abandon my tank. My main gun is still working…',
		by: 'Second Lieutenant Arun Khetarpal, Param Vir Chakra', when: 'On the radio, Battle of Basantar, December 1971',
		note: 'The words differ slightly from one account to another. We left out the end, which has strong language.',
		source: { name: 'NDTV', url: 'https://ndtv.com/opinion/wont-abandon-my-tank-the-story-of-arun-khetarpal-who-clinched-the-1971-victory-for-india-9791863' }
	},
	{
		text: 'The path from dreams to success does exist. May you have the vision to find it, the courage to get on to it, and the perseverance to follow it.',
		by: 'Kalpana Chawla, astronaut', when: 'E-mail to students of her old college, Punjab Engineering College, 2003',
		source: { name: 'Frontline', url: 'https://frontline.thehindu.com/editors-pick/from-karnal-to-houston/article30215858.ece' }
	},
	{
		text: 'Either I will come waving the tricolor after the victory or I will come wrapped in the same tricolor. But I will definitely come.',
		by: 'Captain Vikram Batra, Param Vir Chakra', when: 'To a friend who told him to take care',
		note: 'The words differ from one account to another.',
		source: { name: 'New India Samachar, Government of India', url: 'https://newindiasamachar.pib.gov.in/WriteReadData/flipbook/2022/Jul/1st/English/files/basic-html/page8.html' }
	},
	{
		text: 'Professional knowledge has to be acquired the hard way.',
		by: 'Field Marshal Sam Manekshaw', when: 'From the same talk on leadership',
		source: { name: 'Indian Defence Review', url: 'https://indiandefencereview.com/interviews/leadership-in-the-21st-century-sam-manekshaw-mc/' }
	},
	{
		text: 'Where the mind is without fear and the head is held high',
		by: 'Rabindranath Tagore', when: 'The first line of poem 35 in Gitanjali, in his own English',
		source: { name: 'University of Toronto Libraries', url: 'https://rpo.library.utoronto.ca/content/gitanjali-35' }
	},
	{
		text: 'Arise, awake, and stop not till the goal is reached.',
		by: 'Swami Vivekananda', when: 'Speaking at Lahore, 12 November 1897',
		source: { name: 'Complete Works, volume 3', url: 'https://vivekananda.com/works/lectures-from-colombo-to-almora/the-vedanta' }
	},
	{
		text: 'When you go home, tell them of us and say, for your tomorrow, we gave our today.',
		by: 'Kohima War Cemetery', when: 'Carved on the 2nd Division memorial, for the battle of 1944',
		source: { name: 'Commonwealth War Graves Commission', url: 'https://www.cwgc.org/find-a-cemetery/cemetery/2058100/kohima-war-cemetery/' }
	}
];

/** Official mottos, in English. */
export const mottos: { who: string; text: string; source: Source }[] = [
	{ who: 'Indian Air Force', text: 'Touch the sky with glory', source: { name: 'Indian Air Force, AFCAT site', url: 'https://afcat.cdac.in/AFCAT/mottoOfIAF' } },
	{ who: 'Indian Navy', text: 'May the Ocean God be auspicious unto us', source: { name: 'Press Information Bureau', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1880977' } }
];
