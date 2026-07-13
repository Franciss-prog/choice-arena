<script lang="ts">
	import DecisionForm from '$lib/components/DecisionForm.svelte';
	import ModeSelection from '$lib/components/ModeSelection.svelte';
	import BattleMode from '$lib/components/BattleMode.svelte';
	import EliminationMode from '$lib/components/EliminationMode.svelte';
	import ResultsScreen from '$lib/components/ResultsScreen.svelte';
	import CoinFlipTest from '$lib/components/psychology/CoinFlipTest.svelte';
	import RegretTest from '$lib/components/psychology/RegretTest.svelte';
	import FutureSelfTest from '$lib/components/psychology/FutureSelfTest.svelte';

	import { decisions, type Decision } from '$lib/stores';
	import { slide } from 'svelte/transition';

	type View =
		| 'form'
		| 'modeSelection'
		| 'coinFlip'
		| 'regretTest'
		| 'futureSelfTest'
		| 'battle'
		| 'elimination'
		| 'results';

	let currentView = $state<View>('form');
	let activeDecision = $state<Decision | null>(null);
	let workflow = $state<View[]>([]);

	$effect(() => {
		if (currentView === 'form' && $decisions.length > 0) {
			const newDecision = $decisions.find((d) => !d.winner && !d.path);
			if (newDecision) {
				activeDecision = newDecision;
				currentView = 'modeSelection';
			}
		}
	});

	function onModeSelect(detail: {
		mode: 'battle' | 'elimination';
		tests: { coinFlip: boolean; regret: boolean; futureSelf: boolean };
	}) {
		const { mode, tests } = detail;
		workflow = [];
		if (tests.coinFlip) workflow.push('coinFlip');
		if (tests.regret) workflow.push('regretTest');
		if (tests.futureSelf) workflow.push('futureSelfTest');
		workflow.push(mode);
		workflow.push('results');
		nextWorkflowStep();
	}

	function nextWorkflowStep() {
		if (workflow.length > 0) {
			currentView = workflow.shift() as View;
		} else {
			goHome();
		}
	}

	function goHome() {
		activeDecision = null;
		currentView = 'form';
		workflow = [];
	}

	function viewResults(decision: Decision) {
		activeDecision = decision;
		currentView = 'results';
	}
</script>

<div class="min-h-screen">
	<header class="pt-12 pb-8 text-center relative">
		<div
			class="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/[0.02] to-transparent pointer-events-none"
		></div>
		<div class="relative">
			<button
				type="button"
				class="text-5xl md:text-6xl font-black tracking-tight cursor-pointer hover:text-gray-600 transition-colors duration-200"
				onclick={goHome}
			>
				Choice Arena
			</button>
			<p class="text-base text-gray-400 mt-3 font-medium">
				Make hard decisions, one battle at a time.
			</p>
			<div class="inline-flex items-center gap-3 mt-6">
				<div class="w-8 h-px bg-gray-300"></div>
				<span class="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase"
					>Decision Engine</span
				>
				<div class="w-8 h-px bg-gray-300"></div>
			</div>
		</div>
	</header>

	<main class="pb-24">
		<div class="max-w-2xl mx-auto px-4">
			{#if activeDecision}
				<div transition:slide>
					{#if currentView === 'modeSelection'}
						<ModeSelection onstart={onModeSelect} />
					{:else if currentView === 'coinFlip'}
						<CoinFlipTest decision={activeDecision} onfinished={nextWorkflowStep} />
					{:else if currentView === 'regretTest'}
						<RegretTest decision={activeDecision} onfinished={nextWorkflowStep} />
					{:else if currentView === 'futureSelfTest'}
						<FutureSelfTest decision={activeDecision} onfinished={nextWorkflowStep} />
					{:else if currentView === 'battle'}
						<BattleMode decision={activeDecision} onfinished={nextWorkflowStep} />
					{:else if currentView === 'elimination'}
						<EliminationMode decision={activeDecision} onfinished={nextWorkflowStep} />
					{:else if currentView === 'results'}
						<ResultsScreen decision={activeDecision} />
						<div class="mt-8 text-center">
							<button onclick={goHome} class="btn-secondary"> Back to Decisions </button>
						</div>
					{/if}
				</div>
			{:else}
				<div transition:slide>
					<DecisionForm />

					<div class="divider"></div>

					<div class="container-slim mx-auto">
						<div class="flex items-center gap-3 mb-6">
							<div class="w-6 h-px bg-gray-300"></div>
							<h2 class="text-sm font-semibold tracking-[0.15em] text-gray-400 uppercase">
								Decision History
							</h2>
						</div>

						{#if $decisions.length > 0}
							<div class="space-y-3">
								{#each $decisions as d (d.id)}
									{#if d.winner}
										<div
											class="card hover:shadow-md transition-shadow duration-200 overflow-hidden"
										>
											<button
												type="button"
												class="w-full text-left p-5 cursor-pointer"
												onclick={() => viewResults(d)}
											>
												<div class="flex items-center justify-between">
													<div class="flex-1 min-w-0 mr-4">
														<p class="font-bold text-gray-900 truncate">{d.title}</p>
														<p class="text-sm text-gray-500 mt-1">
															Winner: {d.options.find((o) => o.id === d.winner)?.text}
														</p>
													</div>
													<span class="btn-ghost text-sm shrink-0 py-1.5 px-3">View</span>
												</div>
											</button>
										</div>
									{/if}
								{/each}
							</div>
						{:else}
							<div class="text-center py-12 card-flat">
								<p class="text-gray-400 font-medium">No decisions made yet.</p>
								<p class="text-gray-300 text-sm mt-1">Your decision history will appear here.</p>
							</div>
						{/if}
					</div>
				</div>
			{/if}
		</div>
	</main>

	<footer
		class="fixed bottom-0 inset-x-0 h-16 bg-gradient-to-t from-white via-white to-transparent pointer-events-none"
	></footer>
</div>
