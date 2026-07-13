<script lang="ts">
	import { decisions, type Decision, type Option } from '$lib/stores';
	import { fly } from 'svelte/transition';

	let { decision, onfinished }: { decision: Decision; onfinished?: () => void } = $props();

	let remainingOptions = $state<Option[]>([]);
	let eliminated = $state<Option[]>([]);

	$effect(() => {
		if (remainingOptions.length === 0 && decision.options.length > 0) {
			remainingOptions = [...decision.options];
		}
	});

	function eliminateOption(option: Option) {
		eliminated = [...eliminated, option];
		remainingOptions = remainingOptions.filter((o) => o.id !== option.id);

		if (remainingOptions.length === 1) {
			const winner = remainingOptions[0];
			decisions.update((ds) =>
				ds.map((d) =>
					d.id === decision.id
						? {
								...d,
								winner: winner.id,
								eliminated: [...(d.eliminated || []), ...eliminated],
								ranking: [winner, ...eliminated.reverse()]
							}
						: d
				)
			);
			onfinished?.();
		}
	}
</script>

<div class="max-w-lg mx-auto">
	<div class="text-center mb-8">
		<div class="flex items-center justify-center gap-3 mb-3">
			<div class="w-8 h-px bg-gray-300"></div>
			<span class="text-xs font-semibold tracking-[0.15em] text-gray-400 uppercase"
				>Elimination Mode</span
			>
			<div class="w-8 h-px bg-gray-300"></div>
		</div>
		<h2 class="text-2xl font-bold text-gray-900">{decision.title}</h2>
	</div>

	<div class="flex items-center gap-4 mb-6">
		<div class="flex-1 h-px bg-gray-200"></div>
		<span class="text-sm font-semibold text-gray-400">
			{remainingOptions.length} remaining — tap to eliminate
		</span>
		<div class="flex-1 h-px bg-gray-200"></div>
	</div>

	<div class="flex flex-wrap justify-center gap-3">
		{#each remainingOptions as option (option.id)}
			<button
				transition:fly={{ duration: 200 }}
				onclick={() => eliminateOption(option)}
				class="card px-5 py-4 text-lg font-bold text-gray-900 cursor-pointer hover:border-red-300 hover:bg-red-50 hover:text-red-600 transition-all duration-200 active:scale-95"
			>
				{option.text}
			</button>
		{/each}
	</div>

	{#if eliminated.length > 0}
		<div class="mt-10">
			<div class="flex items-center gap-3 mb-4">
				<div class="w-6 h-px bg-gray-300"></div>
				<h3 class="text-sm font-semibold tracking-[0.15em] text-gray-400 uppercase">Eliminated</h3>
			</div>
			<div class="flex flex-wrap gap-2">
				{#each eliminated as option (option.id)}
					<span class="badge bg-gray-100 text-gray-500 line-through">{option.text}</span>
				{/each}
			</div>
		</div>
	{/if}
</div>
