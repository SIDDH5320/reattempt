/**
 * The red stamp: it lifts, drops, hits, throws a little ink, and the paper dips. The underline follows.
 * It has landed 230 ms after the start. Any tap or key jumps to the end, so nobody waits for it.
 */
const ENTER = 'cubic-bezier(.16,1,.3,1)', LAND = 'cubic-bezier(.5,0,.75,0)';
export const ink = [[-64, -16, 7], [-52, 18, 4], [-30, -30, 5], [-12, 30, 4], [14, -34, 6], [30, 26, 5], [50, -24, 4], [66, 10, 7], [-78, 4, 3], [78, -8, 3]];

export function slam(paper: HTMLElement) {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
	const all: Animation[] = [];
	const go = (e: Element | null, frames: Keyframe[], delay: number, duration: number, easing = ENTER) => {
		if (e) all.push(e.animate(frames, { delay, duration, easing, fill: 'backwards' }));
	};
	const find = (s: string) => paper.querySelector(s);

	go(find('.stamp'), [
		{ opacity: 0, transform: 'scale(2.3)', easing: 'ease-out' },
		{ opacity: 0.85, transform: 'translateY(-10px) scale(2.6)', offset: 0.48, easing: LAND },
		{ opacity: 1, transform: 'none' }
	], 0, 230, 'linear');
	go(find('.trail'), [{ opacity: 0, transform: 'translateY(-12px) scale(1.2)' }, { opacity: 0.28, transform: 'translateY(-9px) scale(1.14)', offset: 0.5 }, { opacity: 0, transform: 'none' }], 130, 130, 'linear');
	go(find('.spread'), [{ opacity: 0, transform: 'scale(.96)' }, { opacity: 0.3, transform: 'scale(.98)', offset: 0.04 }, { opacity: 0, transform: 'scale(1.16,1.34)' }], 230, 420);
	paper.querySelectorAll('.ink').forEach((e, i) => {
		const [x, y] = ink[i];
		go(e, [
			{ opacity: 0, transform: `translate(${x * 0.45}px,${y * 0.45}px) scale(.4)` },
			{ opacity: 0.95, transform: `translate(${x}px,${y}px)`, offset: 0.35 },
			{ opacity: 0.95, transform: `translate(${x}px,${y}px)`, offset: 0.6 },
			{ opacity: 0, transform: `translate(${x}px,${y + 2}px) scale(.8)` }
		], 230, 340);
	});
	go(paper, [{ transform: 'none' }, { transform: 'translateY(5px) scale(.992)', offset: 0.22 }, { transform: 'translateY(-1.5px)', offset: 0.62 }, { transform: 'none' }], 230, 300, 'ease-out');
	paper.querySelectorAll('.mark path').forEach((e) => go(e, [{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], 400, 260));
	const buzz = setTimeout(() => navigator.vibrate?.(12), 230);

	const end = () => {
		clearTimeout(buzz);
		all.forEach((a) => a.finish());
		stop();
	};
	const stop = () => (removeEventListener('pointerdown', end), removeEventListener('keydown', end));
	addEventListener('pointerdown', end);
	addEventListener('keydown', end);
	return () => (clearTimeout(buzz), stop(), all.forEach((a) => a.cancel()));
}
