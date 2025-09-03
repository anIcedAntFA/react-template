import { describe, expect, it, vi } from 'vitest';

import { TIMER_LIB } from '../timer.lib';

describe('sleep', () => {
	it('should return a Promise', () => {
		const result = TIMER_LIB.sleep(100);

		expect(result).toBeInstanceOf(Promise);
		expect(typeof result.then).toBe('function');
		expect(typeof result.catch).toBe('function');
	});

	it('should resolve to undefined', async () => {
		const result = await TIMER_LIB.sleep(1);

		expect(result).toBeUndefined();
	});

	it('should work with zero delay', async () => {
		const start = Date.now();
		await TIMER_LIB.sleep(0);
		const end = Date.now();

		// Should complete very quickly
		expect(end - start).toBeLessThan(10);
	});

	it('should actually delay execution', async () => {
		const start = Date.now();
		await TIMER_LIB.sleep(50);
		const end = Date.now();

		// Should take at least 40ms (allowing some tolerance for timing)
		expect(end - start).toBeGreaterThanOrEqual(40);
		// But not too long (in case of system lag)
		expect(end - start).toBeLessThan(200);
	});

	it('should work correctly with async/await pattern', async () => {
		const mockFn = vi.fn();

		const testFunction = async () => {
			mockFn('start');
			await TIMER_LIB.sleep(10);
			mockFn('after sleep');
			return 'completed';
		};

		const result = await testFunction();

		expect(result).toBe('completed');
		expect(mockFn).toHaveBeenCalledWith('start');
		expect(mockFn).toHaveBeenCalledWith('after sleep');
		expect(mockFn).toHaveBeenCalledTimes(2);
	});

	it('should handle multiple concurrent sleep calls', async () => {
		const start = Date.now();

		// Start multiple sleep operations
		const promises = [
			TIMER_LIB.sleep(20),
			TIMER_LIB.sleep(30),
			TIMER_LIB.sleep(10),
		];

		await Promise.all(promises);
		const end = Date.now();

		// Should take at least as long as the longest sleep (30ms)
		expect(end - start).toBeGreaterThanOrEqual(25);
		// All should resolve to undefined
		const results = await Promise.all(promises);
		expect(results).toEqual([undefined, undefined, undefined]);
	});

	it('should integrate well with real-world async scenarios', async () => {
		const results: string[] = [];

		const simulateAsyncOperation = async (id: string, delay: number) => {
			results.push(`${id} started`);
			await TIMER_LIB.sleep(delay);
			results.push(`${id} completed`);
		};

		// Start operations with different delays
		const op1 = simulateAsyncOperation('op1', 30);
		const op2 = simulateAsyncOperation('op2', 10);

		await Promise.all([op1, op2]);

		// Should have correct start/complete order
		expect(results).toEqual([
			'op1 started',
			'op2 started',
			'op2 completed',
			'op1 completed',
		]);
	});

	it('should work with Promise.race', async () => {
		const promises = [
			TIMER_LIB.sleep(100).then(() => 'slow'),
			TIMER_LIB.sleep(10).then(() => 'fast'),
		];

		const result = await Promise.race(promises);

		expect(result).toBe('fast');
	});

	it('should handle negative delays gracefully', async () => {
		// setTimeout typically treats negative delays as 0
		const start = Date.now();
		await TIMER_LIB.sleep(-100);
		const end = Date.now();

		expect(end - start).toBeLessThan(10);
	});

	it('should handle very small fractional delays', async () => {
		const start = Date.now();
		await TIMER_LIB.sleep(0.5);
		const end = Date.now();

		// Should complete very quickly
		expect(end - start).toBeLessThan(10);
	});
});
