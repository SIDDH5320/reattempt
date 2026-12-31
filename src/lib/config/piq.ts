/**
 * PIQ practice, on /piq/. Claude wrote the questions and Siddh approved putting them live on 2026-12-31. Edit them freely.
 * The boxes follow the subjects of the real form in our own words. Never ask for names, ID numbers, dates of birth or income.
 * `asks` are questions, never answers or hints at a "right" one. `empty` is asked when the box is left blank.
 */
export type Box = { id: string; label: string; eg: string; asks: string[]; empty?: string };
export type Part = { title: string; note: string; boxes: Box[] };
export const maxLetters = 90;

export const parts: Part[] = [
	{
		title: 'Where you are from', note: 'Town and state are enough. No full address.',
		boxes: [
			{ id: 'longest', label: 'Where you have lived the longest', eg: 'Nashik, Maharashtra', asks: ['What is this place known for?', 'If you ran this place for a year, what would you fix first, and how?'] },
			{ id: 'now', label: 'Where you live now', eg: 'Pune, a hostel', asks: ['What was the hardest part of settling in here?', 'Which local problem have you seen yourself, and what did you do about it?'] }
		]
	},
	{
		title: 'Your family', note: 'Write only what you are comfortable with. Leave out what does not apply.',
		boxes: [
			{ id: 'parents', label: 'What your parents or guardian do', eg: 'Father farms, mother teaches', asks: ['What does a normal working day look like for them?', 'Who do you go to first when something goes wrong, and why?'] },
			{ id: 'siblings', label: 'Brothers and sisters', eg: 'One elder sister, a nurse', asks: ['How are you different from each other?', 'What was your last real disagreement about, and how did it end?'] },
			{ id: 'home', label: 'What you handle at home', eg: 'Bills and groceries', asks: ['What happens at home when you are away?', 'When did you last forget this, and who noticed?'], empty: 'What at home depends on you?' }
		]
	},
	{
		title: 'Studies and work', note: 'Rough marks are fine here. On the real form they must be exact.',
		boxes: [
			{ id: 'school', label: 'Marks in 10th and 12th', eg: '82% and 74%', asks: ['Why did your marks go up or down between the two?', 'Which subject did you avoid, and what did you do about it?'] },
			{ id: 'college', label: 'College and course', eg: 'BSc Physics, second year', asks: ['Why this course, and who decided it?', 'Explain one thing you learnt here to someone who never studied it.'] },
			{ id: 'job', label: 'Your work now, if any', eg: 'Part-time tutor', asks: ['What does your work need from you on a bad day?', 'Why do you want to leave it for the forces?'] }
		]
	},
	{
		title: 'Outside class', note: 'Write only what you can talk about. Every box can become a question.',
		boxes: [
			{ id: 'games', label: 'Games you play', eg: 'Football', asks: ['Which position do you play, and why that one?', 'When did you last play, and what was the score?'], empty: 'No game on your form. How do you keep yourself fit?' },
			{ id: 'level', label: 'Highest level you played at', eg: 'College team, 2 years', asks: ['Tell me about a match you lost. What changed after it?', 'Who was the weakest player in the team, and how did you treat them?'] },
			{ id: 'hobbies', label: 'Hobbies', eg: 'Cooking, trekking', asks: ['When did you last do this, and what came out of it?', 'What have you got better at in the last six months?'], empty: 'No hobby on your form. What did you do last Sunday?' },
			{ id: 'roles', label: 'Times you were in charge', eg: 'Blood donation camp, team lead', asks: ['What went wrong that day, and what did you do?', 'Who in the team did not listen to you? How did you handle it?'], empty: 'Nothing here. When did people last follow a plan of yours, even a small one?' }
		]
	},
	{
		title: 'You and the forces', note: 'Trying again is common. Write it as it happened.',
		boxes: [
			{ id: 'ncc', label: 'NCC or scouts', eg: 'NCC Army wing, B certificate', asks: ['Which camp do you remember most, and why?', 'What did you teach a junior there?'] },
			{ id: 'entry', label: 'Service and entry', eg: 'Army, CDS', asks: ['Why this service and not the other two?', 'What will you do if you do not get in this time?'], empty: 'Which service do you want, and what made you choose it?' },
			{ id: 'before', label: 'Earlier SSB attempts', eg: 'One, screened out', asks: ['What do you think went wrong last time?', 'What have you done differently since then?'] }
		]
	}
];

/** One line of the question list: the student's own words, or the box they left blank, and what may be asked. */
export type Asked = { id: string; from: string; blank: boolean; asks: string[] };
export const questionsFor = (answers: Record<string, string>): Asked[] =>
	parts.flatMap((p) => p.boxes).flatMap((b): Asked[] => {
		const text = (answers[b.id] ?? '').trim();
		if (text) return [{ id: b.id, from: text, blank: false, asks: b.asks }];
		return b.empty ? [{ id: b.id, from: `${b.label}: left blank`, blank: true, asks: [b.empty] }] : [];
	});
