<script lang="ts">
	import type { Decision } from '$lib/stores';
	import { fly } from 'svelte/transition';

	let { decision }: { decision: Decision } = $props();

	function getOptionText(id: string): string {
		if (id === 'bye') return 'BYE';
		return decision.options.find((o) => o.id === id)?.text ?? 'Unknown';
	}
</script>

<div class="max-w-2xl mx-auto">
	<div in:fly={{ duration: 300 }} class="text-center mb-10">
		<div class="flex items-center justify-center gap-3 mb-3">
			<div class="w-8 h-px bg-gray-300"></div>
			<span class="text-xs font-semibold tracking-[0.15em] text-gray-400 uppercase">Results</span>
			<div class="w-8 h-px bg-gray-300"></div>
		</div>
		<h2 class="text-2xl font-bold text-gray-900">{decision.title}</h2>
		<p class="text-gray-400 mt-2">
			Completed on {new Date(decision.createdAt).toLocaleDateString()}
		</p>
	</div>

	<div
		in:fly={{ duration: 300, delay: 150 }}
		class="card p-8 md:p-10 text-center mb-10 border-t-4 border-blue-600"
	>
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
		<p class="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">Winner</p>
		<p class="text-4xl md:text-5xl font-black text-gray-900">
			{decision.winner ? getOptionText(decision.winner) : 'No winner decided'}
		</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
		<div class="card p-6">
			<h3 class="label mb-4">Final Ranking</h3>
			{#if decision.ranking}
				<ol class="space-y-2">
					{#each decision.ranking as option, i (option.id)}
						<li
							class={'flex items-center gap-3 px-3 py-2 rounded-lg ' +
								(i === 0 ? 'bg-blue-50 border border-blue-100' : '')}
						>
							<span
								class={'w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ' +
									(i === 0 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600')}
							>
								{i + 1}
							</span>
							<span class={'font-medium ' + (i === 0 ? 'text-blue-800' : 'text-gray-900')}
								>{option.text}</span
							>
						</li>
					{/each}
				</ol>
			{/if}
		</div>

		<div class="card p-6">
			<h3 class="label mb-4">Eliminated</h3>
			{#if decision.eliminated}
				<ul class="space-y-2">
					{#each decision.eliminated as option (option.id)}
						{#if option.id !== 'bye'}
							<li class="flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-50">
								<span class="w-2 h-2 rounded-full bg-gray-300 shrink-0"></span>
								<span class="text-gray-500 line-through">{option.text}</span>
							</li>
						{/if}
					{/each}
				</ul>
			{/if}
		</div>
	</div>

	{#if decision.path}
		<div class="card p-6 mt-6">
			<h3 class="label mb-4">Decision Path</h3>
			<div class="space-y-1">
				{#each decision.path as winnerId, i (i)}
					<div class="flex items-center gap-3 px-3 py-2">
						<span
							class="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700 shrink-0"
							>{i + 1}</span
						>
						<div class="flex-1 h-px bg-gray-200"></div>
						<span class="font-medium text-gray-700">{getOptionText(winnerId)}</span>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
