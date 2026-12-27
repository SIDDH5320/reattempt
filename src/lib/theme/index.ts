import drone from '#lib/assets/drone.webp';
import jet from '#lib/assets/jet.webp';
import ship from '#lib/assets/ship.webp';
import tank from '#lib/assets/tank.webp';

export const themes = [
	{ id: 'orange', name: 'Blood orange', bg: '#f4511e', a: '#fff0da', b: '#2c0508' },
	{ id: 'blueberry', name: 'Blueberry', bg: '#141f5c', a: '#b4c3ff', b: '#ff9a5a' },
	{ id: 'lemon', name: 'Lemon', bg: '#0f4a2a', a: '#fed900', b: '#fce7a7' },
	{ id: 'violet', name: 'Violet', bg: '#efc9ff', a: '#44085c', b: '#ff5a3c' }
] as const;
export type ThemeId = (typeof themes)[number]['id'];

export const currentTheme = () => (document.documentElement.dataset.theme ?? 'orange') as ThemeId;

/** Fetch every theme's picture when the picker opens, so a new theme never shows an empty space. */
export function loadPictures() {
	for (const src of [jet, ship, tank, drone]) new Image().src = src;
}

function apply(id: ThemeId) {
	document.documentElement.dataset.theme = id;
	document.querySelector<HTMLMetaElement>('meta[name=theme-color]')?.setAttribute('content', themes.find((t) => t.id === id)!.bg);
	try {
		localStorage.setItem('theme', id);
	} catch {
		// Private mode: the theme still works for this visit.
	}
}

/** A liquid edge that rises from the bottom (p = 0) to the top (p = 1). */
export function liquid(p: number, w: number, h: number) {
	const amp = Math.min(60, h * 0.06) * Math.sin(Math.PI * p) ** 0.7;
	const y = h + 70 - (h + 140) * p;
	const pts = Array.from({ length: 41 }, (_, i) => {
		const x = i / 40;
		return `${(x * w).toFixed(0)}px ${(y + amp * (Math.sin(x * 7 + p * 9) * 0.75 + Math.sin(x * 15 - p * 7) * 0.28)).toFixed(1)}px`;
	});
	return `polygon(${pts.join(',')},${w}px ${h + 200}px,0px ${h + 200}px)`;
}

export async function setTheme(id: ThemeId) {
	const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (id === currentTheme()) return;
	if (calm || !document.startViewTransition) return apply(id);
	const change = document.startViewTransition(() => apply(id));
	try {
		await change.ready;
		const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
		document.documentElement.animate(
			{ clipPath: Array.from({ length: 31 }, (_, i) => liquid(ease(i / 30), innerWidth, innerHeight)) },
			{ duration: 950, pseudoElement: '::view-transition-new(root)' }
		);
	} catch {
		// The browser skipped the motion. The theme has already changed.
	}
}
