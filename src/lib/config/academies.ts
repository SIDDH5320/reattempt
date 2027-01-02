import dawn from '#lib/assets/ota-dawn.webp';
import dawnSmall from '#lib/assets/ota-dawn-small.webp';
import ima from '#lib/assets/ima.webp';
import nda from '#lib/assets/nda.webp';
import ota from '#lib/assets/ota.webp';

/**
 * The photos on /qualities. Real places, never drawings. Each photo keeps its credit beside it: the licences ask for the
 * author, the licence and a note that it was changed. Record every photo in lib/assets/PHOTOS.md too.
 */
type Credit = { by: string; page: string; licence: string; licenceUrl: string };
const bySa = (v: string) => ({ licence: `CC BY-SA ${v}`, licenceUrl: `https://creativecommons.org/licenses/by-sa/${v}/` });

export const hero = {
	src: dawn, small: dawnSmall, alt: 'A low sun in an orange morning sky, with people in uniform standing by the trees',
	where: 'Officers Training Academy, Chennai, early morning',
	credit: { by: 'Rajsekhar27031999', page: 'https://commons.wikimedia.org/wiki/File:Sunrising_at_OTA_chennai.jpg', ...bySa('4.0') } as Credit
};

export const academies: { short: string; name: string; place: string; about: string; src: string; alt: string; credit: Credit }[] = [
	{
		short: 'NDA', name: 'National Defence Academy', place: 'Khadakwasla, Pune',
		about: 'Army, Navy and Air Force cadets train here together before each goes to their own service.',
		src: nda, alt: 'The large pink stone dome of Sudan Block at the National Defence Academy, under a blue sky',
		credit: { by: 'Nirvanareborn', page: 'https://commons.wikimedia.org/wiki/File:Sudan_Block_NDA.JPG', licence: 'public domain', licenceUrl: 'https://commons.wikimedia.org/wiki/File:Sudan_Block_NDA.JPG' }
	},
	{
		short: 'IMA', name: 'Indian Military Academy', place: 'Dehradun',
		about: 'Army cadets have trained here since 1932. The motto above was first spoken in this academy.',
		src: ima, alt: 'An old field gun, with the red brick main building and white clock tower of the Indian Military Academy behind it',
		credit: { by: 'Srinath G M', page: 'https://commons.wikimedia.org/wiki/File:Indian_Military_Academy,_Dehradun,_Uttrakhand,_India.jpg', ...bySa('3.0') }
	},
	{
		short: 'OTA', name: 'Officers Training Academy', place: 'Chennai',
		about: 'Men and women train here for a Short Service Commission in the Army.',
		src: ota, alt: 'The white main building of the Officers Training Academy in Chennai, with lawns in front',
		credit: { by: 'Army Training Command, Indian Army', page: 'https://commons.wikimedia.org/wiki/File:OTA_Chennai.jpg', licence: 'Government Open Data License, India', licenceUrl: 'https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf' }
	}
];
