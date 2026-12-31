/**
 * The 15 Officer Like Qualities, for the /qualities page. Plain English only: Siddh asked for no Hindi here.
 * The names and the four groups are the ones SSB books and coaching sites commonly use. No official public list was found (31 Dec 2026).
 * The meanings and questions are our own words. Never add marks, scores or a self-rating.
 */
export const qualities: { group: string; about: string; list: { name: string; means: string; ask: string }[] }[] = [
	{
		group: 'Planning and organising',
		about: 'How you think, and how you explain it.',
		list: [
			{ name: 'Effective intelligence', means: 'Using what you know to solve the problem in front of you. Practical sense, not exam marks.', ask: 'When something last went wrong at home, did you fix it or only explain it?' },
			{ name: 'Reasoning ability', means: 'Seeing why something happened and what will follow. You keep facts and guesses apart.', ask: 'Can you give the reason for your last big decision in one line?' },
			{ name: 'Organising ability', means: 'Putting people, time and things in the right order, so the work gets done with what you have.', ask: 'Four friends, one scooter, two hours. Who does what?' },
			{ name: 'Power of expression', means: 'Saying what you mean in simple, clear words, so that others can act on it.', ask: 'Could a ten-year-old repeat your plan after hearing it once?' }
		]
	},
	{
		group: 'Social adjustment',
		about: 'How you live and work with other people.',
		list: [
			{ name: 'Social adaptability', means: 'Settling in with new people and new places, and staying yourself while you do it.', ask: 'Where were you last the new person, and what did you do on day one?' },
			{ name: 'Cooperation', means: 'Working for the goal of the group, even when the idea was not yours.', ask: 'When did you last make someone else’s plan work?' },
			{ name: 'Sense of responsibility', means: 'Doing what you were trusted with, without being chased, and owning the result.', ask: 'What do people hand to you and then stop worrying about?' }
		]
	},
	{
		group: 'Social effectiveness',
		about: 'What changes in a group because you are in it.',
		list: [
			{ name: 'Initiative', means: 'Starting the right thing without waiting to be told, and seeing it through.', ask: 'What did you begin this year that nobody asked you to?' },
			{ name: 'Self-confidence', means: 'Trusting your ability in a new situation, and knowing where it ends.', ask: 'What would you volunteer for today, and what would you ask help with?' },
			{ name: 'Speed of decision', means: 'Choosing a workable answer in time. A perfect answer that comes late is still late.', ask: 'What have you been deciding for a week that needed ten minutes?' },
			{ name: 'Ability to influence the group', means: 'Moving people with reason and example, not with volume.', ask: 'When did a group last change its plan because of something you said?' },
			{ name: 'Liveliness', means: 'Staying cheerful under pressure, and keeping the others going too.', ask: 'When the bus broke down, were you the complaint or the company?' }
		]
	},
	{
		group: 'Dynamic',
		about: 'What keeps you going when it gets hard.',
		list: [
			{ name: 'Determination', means: 'Staying on the goal after the first plan fails.', ask: 'What did you finish after failing at it once?' },
			{ name: 'Courage', means: 'Taking a fair risk for the right reason, and speaking up when it is uncomfortable.', ask: 'When did you last say the honest thing, knowing it would cost you?' },
			{ name: 'Stamina', means: 'Keeping up the effort, in body and in mind, until the work is over.', ask: 'What do you still do properly when you are tired?' }
		]
	}
];
