<script lang="ts">
	import type { Decision } from '$lib/stores';
	import { fly } from 'svelte/transition';

	let {
		decision,
		onfinished
	}: {
		decision: Decision;
		onfinished?: () => void;
	} = $props();

	let currentOptionIndex = $state(0);
	let answers = $state<{ [key: string]: string }>({});

	function next(answer: string) {
		answers[decision.options[currentOptionIndex].id] = answer;
		if (currentOptionIndex < decision.options.length - 1) {
			currentOptionIndex++;
		} else {
			onfinished?.();
		}
	}
</script>

<div class="card p-6 md:p-8 text-center">
	<div class="flex items-center justify-center gap-3 mb-4">
		<div class="w-8 h-px bg-gray-300"></div>
		<span class="text-xs font-semibold tracking-[0.15em] text-gray-400 uppercase">Regret Test</span>
		<div class="w-8 h-px bg-gray-300"></div>
	</div>

	<div class="flex justify-center gap-1.5 mb-8">
		{#each decision.options as _, i}
			<div
				class={"w-8 h-1.5 rounded-full transition-all duration-300 " + (i <= currentOptionIndex ? 'bg-blue-600' : 'bg-gray-200')}
			></div>
		{/each}
	</div>

	{#each decision.options as option, i}
		{#if i === currentOptionIndex}
			<div
				in:fly={{ x: 24, duration: 200 }}
			>
				<p class="text-gray-600 mb-2">If you could never pursue this option, how would you feel?</p>
				<p class="text-2xl md:text-3xl font-bold text-gray-900 mb-8">{option.text}</p>
				<div class="grid grid-cols-3 gap-3 max-w-md mx-auto">
					<button
						onclick={() => next('Devastated')}
						class="btn-secondary text-sm px-4 py-3"
					>Devastated</button>
					<button
						onclick={() => next('Fine')}
						class="btn-secondary text-sm px-4 py-3"
					>Fine</button>
					<button
						onclick={() => next('Relieved')}
						class="btn-secondary text-sm px-4 py-3"
					>Relieved</button>
				</div>
			</div>
		{/if}
	{/each}
</div>
