import { rewrites } from './drill.js';
import { plansOpen } from './plans.js';

/**
 * Why a student would use this site when free words, pictures and timers exist. Shown on Home.
 * `alone` is practising from a word list. Never name or run down another site here.
 * Say only what the free set really does today. Timers and self-checks exist elsewhere for free, so don't call them ours.
 */
export const why: { alone: string; here: string }[] = [
	{ alone: 'You finish 60 words and close the tab.', here: 'You go back through every answer you wrote.' },
	{ alone: 'You feel something was off, but not what.', here: 'The mistake gets a name, like Gyaan or Half done.' },
	{ alone: 'Next set. Same mistake, new word.', here: `Up to ${rewrites} answers with your most common mistake come back. You write them again.` },
	{ alone: 'You learn ready-made lines. So does everyone else.', here: 'No ready-made lines. You get a question that helps you write your own.' }
];

/** The money question, answered straight. No jokes here. */
export const pay = {
	question: 'Then what will the paid plans be for?',
	answer: 'More practice, with the same marking and rewriting: full-length sets and picture tests. Also GPE, lecturette and interview questions.',
	now: plansOpen ? '' : 'They are still being prepared, so there is nothing to pay today. Take the free set first. If it does not help you, you will not need a plan.'
};
