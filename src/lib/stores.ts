import { writable } from 'svelte/store';
import { browser } from '$app/environment';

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

const getInitialDecisions = (): Decision[] => {
	if (browser) {
		const savedDecisions = localStorage.getItem('decisions');
		if (savedDecisions) {
			return JSON.parse(savedDecisions);
		}
	}
	return [];
};

export const decisions = writable<Decision[]>(getInitialDecisions());

if (browser) {
	decisions.subscribe((value) => {
		localStorage.setItem('decisions', JSON.stringify(value));
	});
}
