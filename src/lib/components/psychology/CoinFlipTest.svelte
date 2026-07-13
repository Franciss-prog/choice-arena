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

	let flipped = $state(false);
	let result = $state('');

	function flipCoin() {
		const randomIndex = Math.floor(Math.random() * decision.options.length);
		result = decision.options[randomIndex].text;
		flipped = true;
	}
</script>

<div class="card p-6 md:p-8 text-center">
	<div class="flex items-center justify-center gap-3 mb-4">
		<div class="w-8 h-px bg-gray-300"></div>
		<span class="text-xs font-semibold tracking-[0.15em] text-gray-400 uppercase"
			>Coin Flip Test</span
		>
		<div class="w-8 h-px bg-gray-300"></div>
	</div>

	{#if !flipped}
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
				class="text-blue-600"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg
			>
		</div>
		<p class="text-gray-700 mb-2 text-lg font-medium">Let chance decide?</p>
		<p class="text-gray-500 text-sm mb-6 max-w-md mx-auto">
			Imagine a coin flip will decide for you. Pay close attention to your immediate gut reaction:
			are you relieved, or disappointed?
		</p>
		<button onclick={flipCoin} class="btn-primary">Flip Coin</button>
	{:else}
		<div in:fly={{ duration: 200 }}>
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
					class="text-blue-600"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg
				>
			</div>
			<p class="text-sm text-gray-500 mb-3">The coin has decided. The choice is:</p>
			<p class="text-3xl md:text-4xl font-black text-gray-900 mb-6">{result}</p>
			<p class="text-gray-600 mb-6">How do you feel? Relieved? Disappointed?</p>
			<button onclick={() => onfinished?.()} class="btn-primary">Continue</button>
		</div>
	{/if}
</div>
