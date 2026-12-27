import { labels, srtMarks, storyMarks, keepAsk, type Mark } from './labels.js';
/**
 * The free set, played on /drill/. The words and situations are drafts written by Claude: edit them freely.
 * A picture test stays hidden until its picture is here. Put the file in src/lib/assets, import it at the top,
 * and add it to `items`, such as items: [{ src: tatPicture, alt: '' }].
 */
export type Picture = { src: string };
export type Step = { does: 'look' | 'word' | 'react' | 'box' | 'story' | 'speak'; seconds: number };
export type Round = {
	id: 'tat' | 'wat' | 'srt' | 'ppdt'; name: string; count: string; time: string; orders: string;
	items: string[]; pictures?: Picture[]; steps: Step[]; marks: Mark[]; keep: string;
};

const words = ['River', 'Team', 'Rules', 'Night', 'Failure'];
const situations = [
	'You are on a night train. The man on the next berth faints. The next station is 40 minutes away. You...',
	'You are the captain. Two of your best players stop talking to each other a day before the final. You...',
	'You reach the exam city and see that your certificates are still in the auto that dropped you. You...',
	'The only water pump in your village has failed. The mechanic can come tomorrow evening. You...',
	'Six of you lose the trail on a trek at 4 pm. One friend has a twisted ankle. You...'
];
const tatPictures: Picture[] = [];
const ppdtPictures: Picture[] = [];

const all: Round[] = [
	{
		id: 'tat', name: 'TAT', count: '1 picture', time: '30 seconds to look, 4 minutes to write',
		orders: 'Look first. When the picture goes, write the story behind it: what led to this, what is happening, how it ends.',
		items: tatPictures.map(() => 'Your story'), pictures: tatPictures,
		steps: [{ does: 'look', seconds: 30 }, { does: 'story', seconds: 240 }], marks: storyMarks, keep: keepAsk.story
	},
	{
		id: 'wat', name: 'WAT', count: '5 words', time: '15 seconds each',
		orders: 'Write the first thought each word gives you. The next word comes by itself. There is no going back.',
		items: words, steps: words.map(() => ({ does: 'word', seconds: 15 })), marks: labels, keep: keepAsk.wat
	},
	{
		id: 'srt', name: 'SRT', count: '5 situations', time: '2 minutes 30 seconds for all',
		orders: 'Write what you would really do. One clock runs for all five, and you can go back.',
		items: situations, steps: [{ does: 'react', seconds: situations.length * 30 }], marks: srtMarks, keep: keepAsk.srt
	},
	{
		id: 'ppdt', name: 'PPDT', count: '1 hazy picture', time: '30 seconds to look, 1 minute for the box, 4 to write, 1 to speak',
		orders: 'The picture is hazy on purpose. Look, mark the people in the box, write your story, then tell it aloud.',
		items: ppdtPictures.map(() => 'Your story'), pictures: ppdtPictures,
		steps: [{ does: 'look', seconds: 30 }, { does: 'box', seconds: 60 }, { does: 'story', seconds: 240 }, { does: 'speak', seconds: 60 }],
		marks: storyMarks, keep: keepAsk.story
	}
];

export const rounds = all.filter((r) => r.items.length);
/** Tests that still wait for a picture. The page says so. */
export const waiting = all.filter((r) => !r.items.length).map((r) => r.name);
export const answersInAll = rounds.reduce((n, r) => n + r.items.length, 0);
export const clockMinutes = Math.ceil(rounds.reduce((n, r) => n + r.steps.reduce((s, p) => s + p.seconds, 0), 0) / 60);
/** How many answers of the biggest mistake are written again. */
export const rewrites = 3;
export const limits = { word: 160, react: 300, story: 1500 };
