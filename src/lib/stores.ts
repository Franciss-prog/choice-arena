import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { loadFromLocalStorage, saveToLocalStorage } from '$lib/utils';

export type Option = {
	id: string;
	text: string;
};

export type Decision = {
	id: string;
	title: string;
	options: Option[];
	winner?: string;
	createdAt: Date;
	path?: string[];
	eliminated?: Option[];
	ranking?: Option[];
};

function loadInitialDecisions(): Decision[] {
	if (browser) {
		return loadFromLocalStorage<Decision[]>('decisions') ?? [];
	}
	return [];
}

export const decisions = writable<Decision[]>(loadInitialDecisions());

export function persistToLocalStorage(): void {
	decisions.subscribe((value) => {
		saveToLocalStorage('decisions', value);
	});
}

if (browser) {
	persistToLocalStorage();
}
