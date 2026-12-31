/**
 * Weekly news, on /news/. Newest week first. Siddh approves every week before it is added (2026-12-31).
 * Write in our own words and never copy a newspaper. Each note has its source and one question, never an answer.
 * Check each fact against the source. When sides disagree, say who claims what.
 * The font has only English letters and the rupee sign, so write names without accents.
 */
export type Note = { title: string; text: string; ask: string; sources: { name: string; url: string }[] };
export type Week = { id: string; dates: string; groups: { name: string; notes: Note[] }[] };

const pib = (id: number) => `https://www.pib.gov.in/PressReleasePage.aspx?PRID=${id}`;

export const weeks: Week[] = [
	{
		id: '2026-12-30', dates: '24 to 30 December 2026',
		groups: [
			{
				name: 'Defence', notes: [
					{
						title: "DRDO's underwater drone finishes deep-dive trials",
						text: 'The High Endurance Autonomous Underwater Vehicle (HEAUV) did three days of trials in the Arabian Sea. It made several dives, steered itself, and used Indian-made sonar to find targets and map the seabed. Deeper trials with more autonomy are planned.',
						ask: 'What can an underwater drone do for a navy that a submarine with a crew cannot, and the other way round?',
						sources: [{ name: 'Press Information Bureau, 25 December', url: pib(2355199) }]
					},
					{
						title: 'Longer-range Pinaka rocket tested',
						text: 'DRDO tested an advanced version of the Pinaka Long Range Guided Rocket at Chandipur, Odisha, on 29 December, for its desired maximum range. It was fired from the launcher the Army already uses, so one launcher can fire Pinaka rockets of different ranges. The release does not give the range.',
						ask: 'Why does it matter that the new rocket fits the old launcher?',
						sources: [{ name: 'Press Information Bureau, 29 December', url: pib(2356769) }]
					},
					{
						title: 'Coast Guard gets its first two of 14 new patrol vessels in the water',
						text: 'Parakram and Prashast were launched at Mazagon Dock, Mumbai, on 29 December. Launched means put in the water, not yet in service. An Indian-made AI system will watch the machinery and suggest when to service it. Their work will include patrolling, anti-smuggling, and search and rescue.',
						ask: "How is the Coast Guard's job different from the Navy's?",
						sources: [{ name: 'Press Information Bureau, 29 December', url: pib(2356832) }]
					},
					{
						title: 'Air Force helicopters reach avalanche-hit Kashmir and Ladakh',
						text: 'By 30 December, Air Force helicopters had moved 195 civilians to safety and carried 580 kg of rations. A task force at Kargil is working with the local administration and the National Disaster Response Force (NDRF). In one mission, supplies were dropped from a hovering helicopter.',
						ask: 'You have one helicopter, 20 stranded people and two hours of daylight. How do you decide who goes first?',
						sources: [{ name: 'Press Information Bureau, 30 December', url: pib(2357412) }]
					}
				]
			},
			{
				name: 'India', notes: [
					{
						title: 'ISRO plans 14 launches in 2027',
						text: "Minister Jitendra Singh told the Lok Sabha this on 30 December. NSIL, ISRO's commercial arm, plans two more, and private companies plan five. He said ISRO made four launches in 2026. Shashi Tharoor had asked whether vacancies and people leaving for private firms were slowing ISRO down. The minister said they were not.",
						ask: 'What should ISRO keep for itself, and what can it hand to private companies?',
						sources: [{ name: 'The Hindu (PTI), 30 December', url: 'https://www.thehindu.com/news/national/isro-plans-14-launches-in-2027-minister-jitendra-singh/article71872358.ece' }]
					},
					{
						title: 'Rules on the way for a ₹2,814 crore critical minerals scheme',
						text: 'Mines Minister G. Kishan Reddy told the Lok Sabha that India imports around 95% of its critical minerals. The scheme, approved by the Cabinet on 4 November, will pay 30% of eligible investment for four processing plants: two for lithium and two for nickel. He said recycling old phones and laptops could supply around 35% of critical minerals.',
						ask: 'Where in your own day do you use something that needs lithium? What happens if the supply stops?',
						sources: [{ name: 'The Hindu (PTI), 30 December', url: 'https://www.thehindu.com/news/national/govt-preparing-guidelines-for-2814-crore-scheme-to-promote-critical-mineral-processing-reddy/article71871804.ece' }]
					}
				]
			},
			{
				name: 'World', notes: [
					{
						title: 'The US strikes Havana, and India calls for restraint',
						text: 'On 28 December the US hit four warehouses at the port of Havana, Cuba. Washington says they stored drones and torpedoes that were a threat. Cuba rejects this and told the UN Security Council that the strike broke international law. India said it was "deeply concerned" and asked for restraint, respect for sovereignty, and dialogue.',
						ask: 'India has ties with both countries. What does it gain, and what does it risk, by choosing its words this way?',
						sources: [
							{ name: 'CBS News', url: 'https://www.cbsnews.com/live-updates/cuba-us-strikes-trump-un-world-response/' },
							{ name: 'The Hindu, 28 December', url: 'https://thehindu.com/news/national/india-deeply-concerned-over-cuba-strike-calls-for-restraint/article71866085.ece' }
						]
					},
					{
						title: 'Bangladesh signs for Chinese J-10CE fighters',
						text: 'Bangladesh and China signed the deal in Dhaka on 24 December. The military did not announce the number of jets or the price. Earlier procurement documents mention 20 jets and about $2.3 billion. Pakistan already flies the J-10CE.',
						ask: "If you were planning for India's eastern side, what would you want to know before you worried?",
						sources: [
							{ name: 'Anadolu Agency, 24 December', url: 'https://aa.com.tr/en/asia-pacific/bangladesh-signs-landmark-fighter-jet-deal-with-china/4169380' },
							{ name: 'The Aviationist, 27 December', url: 'https://theaviationist.com/2026-12-27/bangladesh-signs-deal-for-chinese-j-10ce-fighters' }
						]
					},
					{
						title: 'The UN starts 2027 with a caretaker chief',
						text: 'The five permanent members of the Security Council could not agree on who should follow Antonio Guterres. Catherine Pollard of Guyana takes charge on 1 January for two months, the first woman to lead the UN. On 30 December the General Assembly passed a 2027 budget of $3.39 billion, slightly less than in 2026.',
						ask: 'Five countries can block a decision that 193 have to live with. What would you change, and who would object?',
						sources: [
							{ name: 'Associated Press, 30 December', url: 'https://www.courthousenews.com/articles/un-enters-2027-in-uncharted-waters-with-a-caretaker-chief-and-deeply-divided-major-powers' },
							{ name: 'UN press office, 30 December', url: 'https://press.un.org/en/blog/ga12821-0' }
						]
					}
				]
			}
		]
	}
];
