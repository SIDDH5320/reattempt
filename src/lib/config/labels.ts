export type Label = {
	id: string;
	name: string;
	ask: string;
	word: string;
	line: string;
	/** The part of the line that gets underlined. */
	mark: string;
	issue: string;
	joke: string;
	fix: string;
};

/** Mistake labels for word association. The issue comes first, then one joke, then the fix. */
export const labels: Label[] = [
	{
		id: 'gyaan', name: 'Gyaan', ask: 'Are you telling people what they should do?',
		word: 'Honesty', line: 'Everyone should always be honest.', mark: 'should always',
		issue: 'It tells people what to do.', joke: 'The family WhatsApp group already has this covered.',
		fix: 'Write what someone actually does.'
	},
	{
		id: 'ratta', name: 'Ratta', ask: 'Have you read this line somewhere before?',
		word: 'Failure', line: 'Failure is the stepping stone to success.', mark: 'stepping stone',
		issue: 'It is a line you learnt, not a thought you had.', joke: 'This one has been on classroom walls longer than the paint.',
		fix: 'Write it from your own life, in your own words.'
	},
	{
		id: 'dictionary', name: 'Dictionary', ask: 'Does it only explain the word?',
		word: 'Friend', line: 'A friend is a person we can trust.', mark: 'is a person',
		issue: 'It only explains the word.', joke: 'The dictionary is not looking for an assistant.',
		fix: 'Use the word. Show something happening.'
	},
	{
		id: 'sad-ending', name: 'Sad ending', ask: 'Does it stop at the problem?',
		word: 'Accident', line: 'The accident spoiled his whole life.', mark: 'spoiled',
		issue: 'It stops at the problem.', joke: 'Even our saddest films give us a second half.',
		fix: 'Write what someone does next.'
	}
];
export const KEEP = 'keep';
