<script lang="ts">
	import Checkbox from './ui/Checkbox.svelte';

	let {
		onstart
	}: {
		onstart?: (detail: {
			mode: 'battle' | 'elimination';
			tests: { coinFlip: boolean; regret: boolean; futureSelf: boolean };
		}) => void;
	} = $props();

	let selectedMode = $state<'battle' | 'elimination'>('battle');
	let includeCoinFlip = $state(false);
	let includeRegretTest = $state(false);
	let includeFutureSelfTest = $state(false);

	function start() {
		onstart?.({
			mode: selectedMode,
			tests: {
				coinFlip: includeCoinFlip,
				regret: includeRegretTest,
				futureSelf: includeFutureSelfTest
			}
		});
	}
</script>

<div class="card p-6 md:p-8">
	<div class="flex items-center gap-3 mb-2">
		<div
			class="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-sm font-bold shrink-0"
		>
			2
		</div>
		<h2 class="text-xl font-bold text-gray-900">Choose Your Arena</h2>
	</div>
	<p class="text-gray-500 mb-6 ml-11">How do you want to make this decision?</p>

	<div class="mb-8">
		<h3 class="label mb-3">Decision Mode</h3>
		<div class="grid grid-cols-2 gap-3">
			<button
				class={'relative p-5 rounded-xl border-2 text-left transition-all duration-200 ' +
					(selectedMode === 'battle'
						? 'bg-blue-600 border-blue-600 text-white'
						: 'bg-white border-gray-200 text-gray-900 hover:border-blue-400')}
				onclick={() => (selectedMode = 'battle')}
			>
				<div class="font-bold text-lg mb-1">Battle</div>
				<div class={'text-sm ' + (selectedMode === 'battle' ? 'text-blue-100' : 'text-gray-500')}>
					Options face off head-to-head
				</div>
			</button>
			<button
				class={'relative p-5 rounded-xl border-2 text-left transition-all duration-200 ' +
					(selectedMode === 'elimination'
						? 'bg-blue-600 border-blue-600 text-white'
						: 'bg-white border-gray-200 text-gray-900 hover:border-blue-400')}
				onclick={() => (selectedMode = 'elimination')}
			>
				<div class="font-bold text-lg mb-1">Elimination</div>
				<div
					class={'text-sm ' + (selectedMode === 'elimination' ? 'text-blue-100' : 'text-gray-500')}
				>
					Remove options one by one
				</div>
			</button>
		</div>
	</div>

	<div class="mb-8">
		<h3 class="label mb-3">Psychology Exercises</h3>
		<p class="text-sm text-gray-400 mb-3">Optional exercises to uncover what you truly want.</p>
		<div class="space-y-2">
			<Checkbox
				bind:checked={includeCoinFlip}
				label="Coin Flip Test"
				description="See your gut reaction to a random choice"
			/>
			<Checkbox
				bind:checked={includeRegretTest}
				label="Regret Test"
				description="Measure how you'd feel losing each option"
			/>
			<Checkbox
				bind:checked={includeFutureSelfTest}
				label="Future Self Test"
				description="What would future you be proud of?"
			/>
		</div>
	</div>

	<button onclick={start} class="btn-primary w-full text-base">Begin Arena</button>
</div>
