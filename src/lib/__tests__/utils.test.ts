import { describe, it, expect, beforeEach, mock } from 'bun:test';
import { uuid, saveToLocalStorage, loadFromLocalStorage } from '$lib/utils';

describe('uuid', () => {
	it('returns a string', () => {
		const id = uuid();
		expect(typeof id).toBe('string');
	});

	it('returns unique values', () => {
		const ids = new Set(Array.from({ length: 100 }, () => uuid()));
		expect(ids.size).toBe(100);
	});
});

describe('localStorage helpers', () => {
	const storage = new Map<string, string>();

	beforeEach(() => {
		storage.clear();

		Object.defineProperty(globalThis, 'localStorage', {
			value: {
				getItem: mock((key: string) => storage.get(key) ?? null),
				setItem: mock((key: string, value: string) => storage.set(key, value)),
				removeItem: mock((key: string) => storage.delete(key)),
				clear: mock(() => storage.clear())
			},
			writable: true,
			configurable: true
		});
	});

	describe('saveToLocalStorage', () => {
		it('saves data as JSON string', () => {
			const data = { name: 'test', count: 42 };
			saveToLocalStorage('myKey', data);
			expect(storage.get('myKey')).toBe(JSON.stringify(data));
		});
	});

	describe('loadFromLocalStorage', () => {
		it('returns parsed data when key exists', () => {
			storage.set('myKey', JSON.stringify(['a', 'b', 'c']));
			const result = loadFromLocalStorage<string[]>('myKey');
			expect(result).toEqual(['a', 'b', 'c']);
		});

		it('returns null when key does not exist', () => {
			const result = loadFromLocalStorage<string>('missingKey');
			expect(result).toBeNull();
		});

		it('returns null when localStorage is not available', () => {
			Object.defineProperty(globalThis, 'localStorage', { value: undefined, configurable: true });
			const result = loadFromLocalStorage('anyKey');
			expect(result).toBeNull();
		});

		it('handles empty object values', () => {
			storage.set('emptyKey', JSON.stringify({}));
			const result = loadFromLocalStorage<Record<string, unknown>>('emptyKey');
			expect(result).toEqual({});
		});
	});
});
