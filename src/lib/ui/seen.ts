import type { Attachment } from 'svelte/attachments';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Calls `then` once, when enough of the element is on screen. With `stay`, only after it has been there that many
 * milliseconds, so heavier motion does not start for things the student scrolls straight past.
 */
export const seen = (then: () => void, share = 0.35, stay = 0): Attachment => (el) => {
	let timer: ReturnType<typeof setTimeout>;
	const watch = new IntersectionObserver(([e]) => {
		clearTimeout(timer);
		if (!e.isIntersecting) return;
		const go = () => (watch.disconnect(), then());
		if (stay) timer = setTimeout(go, stay);
		else go();
	}, { threshold: share });
	watch.observe(el);
	return () => (clearTimeout(timer), watch.disconnect());
};

/**
 * The element slides up when it comes on screen. Only things that start below the screen are hidden,
 * and only by script, so the page is complete without it.
 */
export const rise = (delay = 0, far = 28): Attachment => (el) => {
	if (calm() || el.getBoundingClientRect().top < innerHeight) return;
	const move = el.animate([{ opacity: 0, transform: `translateY(${far}px)` }, { opacity: 1, transform: 'none' }], { duration: 600, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
	move.pause();
	const stop = seen(() => move.play(), 0.01)(el);
	return () => (stop?.(), move.cancel());
};
