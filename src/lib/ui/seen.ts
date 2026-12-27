import type { Attachment } from 'svelte/attachments';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls `then` once, when enough of the element is on screen. */
export const seen = (then: () => void, share = 0.35): Attachment => (el) => {
	const watch = new IntersectionObserver(([e]) => {
		if (!e.isIntersecting) return;
		watch.disconnect();
		then();
	}, { threshold: share });
	watch.observe(el);
	return () => watch.disconnect();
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
