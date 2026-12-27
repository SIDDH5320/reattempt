/** The surface of the liquid inside a 100 x 100 box. `empty` goes from 0 (full) to 1 (drained). */
export function liquid(empty: number, t: number, height = 5) {
	const y = 100 * empty;
	const a = empty <= 0 || empty >= 1 ? 0 : height * Math.min(1, empty * 12);
	let d = 'M0 110';
	for (let x = 0; x <= 100; x += 4) d += `L${x} ${(y + a * (Math.sin(x / 13 + t * 4.6) * 0.8 + Math.sin(x / 7 - t * 3.4) * 0.3)).toFixed(1)}`;
	return d + 'L100 110Z';
}

/** Calls `step` with the time in seconds about 30 times a second, which is enough for slow liquid and light on cheap phones. Stops when off screen or when the phone asks for less motion. */
export function flow(box: Element, step: (t: number) => void) {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
	let raf = 0, last = 0;
	let timer: ReturnType<typeof setTimeout>;
	const tick = (now: number) => {
		raf = requestAnimationFrame(tick);
		if (now - last < 30) return;
		last = now;
		step(now / 1000);
	};
	const seen = new IntersectionObserver(([e]) => {
		cancelAnimationFrame(raf);
		clearTimeout(timer);
		// A short wait, so a clock that is scrolled straight past costs nothing.
		if (e.isIntersecting) timer = setTimeout(() => (raf = requestAnimationFrame(tick)), 200);
	});
	seen.observe(box);
	return () => (clearTimeout(timer), cancelAnimationFrame(raf), seen.disconnect());
}
