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

	function selectOption() {
		onfinished?.();
	}
</script>

<div class="card p-6 md:p-8 text-center">
	<div class="flex items-center justify-center gap-3 mb-4">
		<div class="w-8 h-px bg-gray-300"></div>
		<span class="text-xs font-semibold tracking-[0.15em] text-gray-400 uppercase"
			>Future Self Test</span
		>
		<div class="w-8 h-px bg-gray-300"></div>
	</div>

	<div
		class="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-6 border border-blue-100"
	>
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="36"
			height="36"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.5"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="text-blue-600"
			><path d="M12 20h9" /><path
				d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"
			/></svg
		>
	</div>

	<p class="text-gray-700 text-lg font-medium mb-2">Look ahead</p>
	<p class="text-gray-500 text-sm mb-8 max-w-md mx-auto">
		Imagine yourself 10 years from now. Which of these choices would that future self be most proud
		that you made today?
	</p>

	<div class="flex flex-col gap-3 max-w-md mx-auto">
		{#each decision.options as option (option.id)}
			<button
				in:fly={{ duration: 200 }}
				onclick={selectOption}
				class="card px-5 py-4 text-left font-bold text-gray-900 cursor-pointer hover:border-blue-500 hover:shadow-lg hover:shadow-blue-100 transition-all duration-200 active:scale-[0.98]"
			>
				{option.text}
			</button>
		{/each}
	</div>
</div>
