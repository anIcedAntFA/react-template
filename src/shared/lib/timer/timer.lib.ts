const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const TIMER_LIB = {
	sleep,
};
