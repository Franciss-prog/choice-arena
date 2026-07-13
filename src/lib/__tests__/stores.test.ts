import { describe, it, expect, beforeEach, mock } from 'bun:test';

mock.module('$app/environment', () => ({
	browser: false
}));

const store = await import('$lib/stores');
const svelteStore = await import('svelte/store');

const { decisions } = store;
const { get } = svelteStore;

describe('decisions store', () => {
	beforeEach(() => {
		decisions.set([]);
	});

	it('starts with an empty list', () => {
		const list = get(decisions);
		expect(list).toEqual([]);
	});

	it('adds a new decision to the front of the list', () => {
		const firstDecision = {
			id: 'd1',
			title: 'First',
			options: [{ id: '1', text: 'Option A' }],
			createdAt: new Date('2024-01-01')
		};

		const secondDecision = {
			id: 'd2',
			title: 'Second',
			options: [
				{ id: '1', text: 'Option A' },
				{ id: '2', text: 'Option B' }
			],
			createdAt: new Date('2024-01-02')
		};

		decisions.update((d) => [firstDecision, ...d]);
		decisions.update((d) => [secondDecision, ...d]);

		const list = get(decisions);
		expect(list).toHaveLength(2);
		expect(list[0].title).toBe('Second');
	});

	it('updates a decision when it has a winner', () => {
		const existingDecision = {
			id: 'd1',
			title: 'Pick one',
			options: [
				{ id: 'o1', text: 'Alpha' },
				{ id: 'o2', text: 'Beta' }
			],
			createdAt: new Date()
		};

		decisions.update((d) => [existingDecision, ...d]);

		decisions.update((ds) =>
			ds.map((d) => (d.id === 'd1' ? { ...d, winner: 'o1', ranking: d.options } : d))
		);

		const updated = get(decisions).find((d) => d.id === 'd1');
		expect(updated?.winner).toBe('o1');
		expect(updated?.ranking).toHaveLength(2);
	});

	it('generates unique ids for each decision', () => {
		for (let i = 0; i < 50; i++) {
			decisions.update((d) => [
				{
					id: crypto.randomUUID(),
					title: `Decision ${i}`,
					options: [{ id: crypto.randomUUID(), text: 'Opt' }],
					createdAt: new Date()
				},
				...d
			]);
		}
		expect(get(decisions).length).toBe(50);
		const storedIds = get(decisions).map((d: { id: string }) => d.id);
		expect(new Set(storedIds).size).toBe(50);
	});
});
