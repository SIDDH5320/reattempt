/**
 * One countdown for every test. It works from a fixed deadline, not by counting ticks,
 * so a locked phone or a slow browser never gives extra time.
 */
export type Countdown = { left(): number; done(): boolean };

export function countdown(seconds: number, now: () => number = Date.now): Countdown {
	const start = now();
	const end = start + seconds * 1000;
	let lowest = seconds;
	return {
		left() {
			// Turning the phone clock back must not add time.
			lowest = Math.max(0, Math.min(lowest, (end - now()) / 1000));
			return lowest;
		},
		done() {
			return this.left() <= 0;
		}
	};
}

/** The number to show: 15 for the whole first second, 0 only when time is over. */
export const shown = (left: number) => Math.ceil(left);
