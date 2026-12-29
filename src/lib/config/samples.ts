import ppdt from '#lib/assets/ppdt-sample.webp';
import tat from '#lib/assets/tat-sample.webp';

/**
 * One sample for each folder on Home. Drafts written by Claude: edit them freely. Keep them different from the free set,
 * so nobody sees a question early. `ask` is a question for the student, never a ready-made answer.
 */
export type Sample = { word?: string; text?: string; list?: string[]; picture?: string; hazy?: boolean; ask: string };
export const samples: Record<string, Sample> = {
	WAT: { word: 'Journey', ask: 'You get 15 seconds. What sentence came to you first?' },
	SRT: { text: 'You are cycling to an exam. An old man falls off his scooter in front of you. The gate closes in 25 minutes. You...', ask: 'What would you really do, from start to finish?' },
	TAT: { picture: tat, ask: 'What led to this, what is happening now, and how does it end?' },
	SD: { list: ['What do your parents say about you?', 'What do your teachers or your boss say?', 'What do your friends say?', 'What do you say about yourself?', 'Who do you want to become?'], ask: 'Which one is the hardest to answer honestly?' },
	PPDT: { picture: ppdt, hazy: true, ask: 'How many people did you see, how old are they, and what is going on?' },
	GPE: { text: 'Eight of you are walking back from a village camp. It is 4 pm. A child on the path has a snake bite, the footbridge ahead is broken, and a full bus is stuck on the far road. You have one bicycle and a rope. It gets dark at 6.', ask: 'What comes first, and who goes where?' },
	Lecturette: { list: ['One habit worth keeping', 'Phones in schools', 'Water in our cities', 'A sport more people should play'], ask: 'Pick one. What are your first and last lines?' },
	'Rapid-fire': { list: ['Which school did you go to?', 'Which subject did you like most, and why?', 'Which one did you avoid?', 'Who were your close friends?', 'What did you play?', 'What did you do in the holidays?'], ask: 'Read them once, look away, and answer all six aloud. How many did you miss?' }
};
