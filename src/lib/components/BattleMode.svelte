<script lang="ts">
	import { decisions, type Decision, type Option } from '$lib/stores';
	import { fly } from 'svelte/transition';

	let {
		decision,
		onfinished
	}: {
		decision: Decision;
		onfinished?: () => void;
	} = $props();

	let survivors = $state<Option[]>([]);
	let currentMatchup = $state<Option[]>([]);
	let champion = $state<Option | null>(null);
	let winPath = $state<string[]>([]);
	let eliminatedList = $state<Option[]>([]);

	$effect(() => {
		if (survivors.length === 0 && decision.options.length > 0) {
			survivors = [...decision.options];
			startTournament();
		}
	});

	function startTournament() {
		if (survivors.length % 2 !== 0) {
			survivors = [...survivors, { id: 'bye', text: 'BYE' }];
		}
		showNextMatchup();
	}

	function showNextMatchup() {
		if (survivors.length === 1) {
			declareChampion(survivors[0]);
			return;
		}

		if (currentMatchup.length === 0) {
			currentMatchup = [survivors[0], survivors[1]];
		}

		if (currentMatchup.length === 2 && currentMatchup[1].id === 'bye') {
			pickWinner(currentMatchup[0]);
		}
	}

	function pickWinner(selected: Option) {
		const loser = currentMatchup.find((o) => o.id !== selected.id);
		if (loser) {
			eliminatedList = [...eliminatedList, loser];
		}
		winPath = [...winPath, selected.id];
		survivors = survivors.filter((o) => o.id !== loser?.id);

		currentMatchup = [];

		if (survivors.length >= 2) {
			currentMatchup = [survivors[0], survivors[1]];
		}
		showNextMatchup();
	}

	function declareChampion(winner: Option) {
		champion = winner;
		decisions.update((ds) =>
			ds.map((d) =>
				d.id === decision.id
					? {
							...d,
							winner: winner.id,
							path: winPath,
							eliminated: eliminatedList,
							ranking: [winner, ...eliminatedList.reverse()]
						}
					: d
			)
		);
		onfinished?.();
	}
</script>

<div class="max-w-lg mx-auto">
	<div class="text-center mb-8">
		<div class="flex items-center justify-center gap-3 mb-3">
			<div class="w-8 h-px bg-gray-300"></div>
			<span class="text-xs font-semibold tracking-[0.15em] text-gray-400 uppercase"
				>Battle Mode</span
			>
			<div class="w-8 h-px bg-gray-300"></div>
		</div>
		<h2 class="text-2xl font-bold text-gray-900">{decision.title}</h2>
	</div>

	{#if champion}
		<div in:fly={{ duration: 300 }} class="card p-8 text-center">
			<div
				class="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="28"
					height="28"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 6 9 6 9z" /><path
						d="M18 9h1.5a2.5 2.5 0 0 0 0-5C17 4 18 9 18 9z"
					/><path d="M4 22h16" /><path
						d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"
					/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path
						d="M18 2H6v7a6 6 0 0 0 12 0V2Z"
					/></svg
				>
			</div>
			<p class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Champion</p>
			<p class="text-3xl font-black text-gray-900">{champion.text}</p>
		</div>
	{:else if currentMatchup.length === 2}
		<div class="flex items-center gap-4 mb-6">
			<div class="flex-1 h-px bg-gray-200"></div>
			<span class="text-sm font-semibold text-gray-400">Choose your winner</span>
			<div class="flex-1 h-px bg-gray-200"></div>
		</div>
		<div class="grid grid-cols-2 gap-4">
			{#each currentMatchup as option (option.id)}
				{#if option.id !== 'bye'}
					<button
						type="button"
						in:fly={{ y: 16, duration: 250 }}
						class="card p-6 text-center cursor-pointer hover:border-blue-500 hover:shadow-lg hover:shadow-blue-100 transition-all duration-200 active:scale-[0.98]"
						onclick={() => pickWinner(option)}
					>
						<p class="text-lg font-bold text-gray-900">{option.text}</p>
						<p class="text-sm text-blue-500 mt-2 font-medium">Click to select</p>
					</button>
				{/if}
			{/each}
		</div>
	{/if}
</div>
