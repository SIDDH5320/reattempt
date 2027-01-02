/** Every message the student reads while practising. Say the issue first, then one joke, then the fix. */
export const say = {
	trial: {
		intro: 'One word. {s} seconds. Write the first thought that comes.',
		promise: 'It stays on this screen. Nothing is saved or sent.',
		blank: { issue: 'You wrote nothing.', joke: 'The word is still waiting. It is getting awkward.', fix: 'Write the first thought, even a small one.' },
		blankAgain: { issue: 'Your second try is blank.', joke: 'You marked it so strictly that even you got scared.', fix: 'Try one more time. Short is fine.' },
		notMarked: { issue: 'You have not marked anything.', joke: 'Even an examiner has to decide.', fix: 'Pick one, or keep the answer.' },
		same: { issue: 'Both answers are the same.', joke: 'Copy-paste is also a reaction, just not the one we asked for.', fix: 'Change the part you marked.' },
		keep: { issue: 'You would keep it.', joke: 'Strict examiner, happy student. Rare combination.', fix: 'Try more words and see if it holds.' },
		done: { issue: 'Same word, second try.', joke: 'In the real test there is no second try, so take it here.', fix: 'Read both. Which one sounds more like you?' }
	},
	drill: {
		promise: 'Your answers stay on this screen. They are not saved or sent, so finish it in one sitting.',
		notMarked: { issue: 'You have not marked this one.', joke: 'The red pen is in your hand.', fix: 'Pick one, or keep the answer.' },
		allBlank: { issue: 'Every answer is blank.', joke: 'Very clean paper. Nothing to correct, nothing to read.', fix: 'Next time, write something every time, even four words.' },
		allKept: { issue: 'You kept every answer you wrote.', joke: 'Either a very good day or a very kind examiner.', fix: 'Read them once more tomorrow, then decide.' },
		blanks: { issue: 'Your main problem was the clock.', joke: 'The clock is not your enemy. It just does not wait.', fix: 'Next time, write a short line first.' },
		done: { issue: 'Written again.', joke: 'The first try was for the clock. This one was for you.', fix: 'Read both. Keep what sounds like you.' }
	},
	piq: {
		promise: 'It stays on this screen. Nothing is saved or sent, so finish it in one sitting.',
		noIds: 'Do not enter names or ID numbers. We never need them.',
		empty: { issue: 'The form is empty.', joke: 'Very private person. Respect.', fix: 'Fill at least one box, then see what it can bring.' },
		scared: 'If a question scares you, that box needs a real story.',
		notPrediction: 'Practice questions we wrote. Not a prediction of your interview.',
		done: { issue: 'You went through all of them.', joke: 'The chair across the table was empty. Next time it will not be.', fix: 'Say the ones you skipped aloud to a friend.' }
	},
	prep: {
		where: 'This page is saved only in this browser. We cannot see it, and it does not move to your other devices.',
		lost: 'Clearing your browser data deletes it. Safari can also delete it if you stay away for about a week, so keep a copy of anything important.',
		noName: { issue: 'This plan has no name.', joke: '"Do something" has never worked as a plan.', fix: 'Write what you will do, like 20 WAT words.' },
		noDay: { issue: 'This plan has no day.', joke: '"Kal se pakka" is not a date.', fix: 'Pick a day.' },
		gone: { issue: 'That time has already passed.', joke: 'We can plan many things, but not yesterday.', fix: 'Pick a later time or another day.' },
		blocked: { issue: 'This browser is not letting us save.', joke: 'It forgets everything the moment you leave. We all know someone like that.', fix: 'Open the site in Chrome or Safari, outside private mode.' },
		noPlans: { issue: 'No plans yet.', joke: 'A plan in your head has a habit of staying there.', fix: 'Add one small thing for tomorrow.' }
	},
	hold: {
		paused: { issue: 'The clock has stopped.', joke: 'The real SSB has no pause button, so enjoy this one.', fix: 'Carry on when you are ready. The question is hidden till then.' },
		quit: { issue: 'If you quit, your answers are gone.', joke: 'The clock has stopped too. It is trying not to look hurt.', fix: 'Carry on, or quit. Quitting does not use up a try.' },
		quitWord: { issue: 'If you quit, this answer is gone.', joke: 'The word will pretend it does not mind.', fix: 'Carry on, or quit and come back any time.' },
		quitMarking: { issue: 'If you quit, your answers and marks are gone.', joke: 'The red pen was just warming up.', fix: 'Carry on to see your most common mistake.' }
	},
	used: { issue: 'You have used your free tries here.', joke: 'By now you know these questions better than the person who wrote them.', fix: 'A third time would test your memory, not your thinking.' },
	notFound: { issue: 'This page does not exist.', joke: 'Wrong room, candidate. It happens.', fix: 'Go back to the start.' }
};
export type Message = { issue: string; joke: string; fix: string };
