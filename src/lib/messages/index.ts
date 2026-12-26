/** Every message the student reads while practising. Say the issue first, then one joke, then the fix. */
export const say = {
	trial: {
		intro: 'One word. {s} seconds. Write the first thought that comes.',
		promise: 'It stays on this screen. Nothing is saved or sent.',
		blank: { issue: 'You wrote nothing.', joke: 'The word is still waiting. It is getting awkward.', fix: 'Write the first thought, even a small one.' },
		blankAgain: { issue: 'Your second try is blank.', joke: 'You marked it so strictly that even you got scared.', fix: 'Try one more time. Short is fine.' },
		notMarked: { issue: 'You have not marked anything.', joke: 'Even an examiner has to decide.', fix: 'Pick one, or keep the answer.' },
		same: { issue: 'Both answers are the same.', joke: 'Copy-paste is also a reaction, just not the one we asked for.', fix: 'Change the part you marked.' },
		keep: { issue: 'You would keep it.', joke: 'Strict examiner, happy student. Rare combination.', fix: 'Try another word and see if it holds.' },
		done: { issue: 'Same word, second try.', joke: 'In the real test there is no second try, so take it here.', fix: 'Read both. Which one sounds more like you?' }
	},
	notFound: { issue: 'This page does not exist.', joke: 'Wrong room, candidate. It happens.', fix: 'Go back to the start.' }
};
export type Message = { issue: string; joke: string; fix: string };
