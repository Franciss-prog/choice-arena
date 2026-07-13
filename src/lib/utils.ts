export function uuid(): string {
	return crypto.randomUUID();
}

export function saveToLocalStorage(key: string, data: unknown): void {
	if (typeof localStorage !== 'undefined') {
		localStorage.setItem(key, JSON.stringify(data));
	}
}

export function loadFromLocalStorage<T>(key: string): T | null {
	if (typeof localStorage !== 'undefined') {
		const saved = localStorage.getItem(key);
		if (saved) {
			return JSON.parse(saved) as T;
		}
	}
	return null;
}
