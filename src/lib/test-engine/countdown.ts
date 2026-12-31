/** The number to show: 15 for the whole first second, 0 only when time is over. */
export const shown = (left: number) => Math.ceil(left);

/** The same number as minutes, for long tests: 2:05. */
export const minutes = (left: number) => `${Math.floor(shown(left) / 60)}:${String(shown(left) % 60).padStart(2, '0')}`;

/**
 * Several clocks in a row, such as five words of 15 seconds, or look then write.
 * It works from one start time, not by counting ticks, so a locked phone or a slow browser never gives extra time.
 * Only pause() stops it.
 */
export function runner(steps: number[], now: () => number = Date.now) {
	let start = now();
	let gone = 0;
	let paused = false;
	const at = () => {
		// Turning the phone clock back must not add time.
		if (!paused) gone = Math.max(gone, (now() - start) / 1000);
		let e = gone;
		for (let i = 0; i < steps.length; i++) {
			if (e < steps[i]) return { step: i, left: steps[i] - e, done: false };
			e -= steps[i];
		}
		return { step: steps.length, left: 0, done: true };
	};
	return {
		at,
		/** Finish the current step early. */
		skip() {
			const { left } = at();
			start -= left * 1000;
			gone += left;
		},
		pause() {
			at();
			paused = true;
		},
		/** Carry on with exactly the time that was left. */
		resume() {
			if (!paused) return;
			start = now() - gone * 1000;
			paused = false;
		}
	};
}
export type Runner = ReturnType<typeof runner>;
