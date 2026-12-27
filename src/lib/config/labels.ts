/** What a student can mark on an answer. `issue` and `fix` are shown when they write it again. */
export type Mark = { id: string; name: string; ask: string; issue: string; fix: string };
export type Label = Mark & {
	word: string;
	line: string;
	/** The part of the line that gets underlined. */
	mark: string;
	joke: string;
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
/** Situation reaction. */
export const srtMarks: Mark[] = [
	{ id: 'half-done', name: 'Half done', ask: 'Is the problem still not solved?', issue: 'The problem is still there.', fix: 'Write till the task is complete.' },
	{ id: 'escape', name: 'Escape', ask: 'Did you avoid it or pass it to someone?', issue: 'Someone else is solving it.', fix: 'Write your own first step.' },
	{ id: 'no-action', name: 'No action', ask: 'Is it only what you felt or thought?', issue: 'It is a feeling, not an action.', fix: 'Write what you did.' },
	{ id: 'superhero', name: 'Superhero', ask: 'Could a real person do this in that time?', issue: 'One person cannot do all this in that time.', fix: 'Keep what you could really do.' },
	{ id: 'essay', name: 'Essay', ask: 'Too long for 30 seconds?', issue: 'It is too long for 30 seconds.', fix: 'Keep only the actions.' }
];
/** Stories: TAT and PPDT. */
export const storyMarks: Mark[] = [
	{ id: 'commentary', name: 'Commentary', ask: 'Does it only describe the picture?', issue: 'It only describes the picture.', fix: 'Write what led to this, and what happens next.' },
	{ id: 'hero-missing', name: 'Hero missing', ask: 'Is it unclear who the story is about?', issue: 'Nobody is leading this story.', fix: 'Give one person a name, an age and a job to do.' },
	{ id: 'no-plan', name: 'No plan', ask: 'Does it skip how the problem was solved?', issue: 'It jumps from the problem to the end.', fix: 'Write the steps in between.' },
	{ id: 'miracle', name: 'Miracle', ask: 'Did luck solve it, not the hero?', issue: 'Luck did the work.', fix: 'Let the hero do it.' },
	{ id: 'to-be-continued', name: 'To be continued', ask: 'Is there no ending?', issue: 'There is no ending.', fix: 'Plan the last line before you start writing.' }
];
export const keepAsk = { wat: 'It is my own thought, and it is clear.', srt: 'Clear action, and the task is complete.', story: 'Hero, plan and ending are all there.' };
export const KEEP = 'keep';
