<script lang="ts">
	import { decisions, type Decision, type Option } from '$lib/stores';
	import { uuid } from '$lib/utils';
	import { fly } from 'svelte/transition';

	let title = $state('');
	let newOption = $state('');
	let options = $state<Option[]>([]);

	function addOption() {
		if (newOption.trim() !== '') {
			options = [...options, { id: uuid(), text: newOption.trim() }];
			newOption = '';
		}
	}

	function removeOption(id: string) {
		options = options.filter((option) => option.id !== id);
	}

	function createDecision() {
		if (title.trim() !== '' && options.length >= 2) {
			const newDecision: Decision = {
				id: uuid(),
				title: title.trim(),
				options,
				createdAt: new Date()
			};
			decisions.update((d) => [newDecision, ...d]);
			title = '';
			options = [];
		}
	}
</script>

<div class="card p-6 md:p-8">
	<div class="flex items-center gap-3 mb-6">
		<div
			class="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-sm font-bold shrink-0"
		>
			1
		</div>
		<h2 class="text-xl font-bold text-gray-900">Create a New Decision</h2>
	</div>

	<form
		onsubmit={(e) => {
			e.preventDefault();
			createDecision();
		}}
	>
		<div class="mb-6">
			<label for="decision-title" class="label">Decision Title</label>
			<input
				id="decision-title"
				type="text"
				bind:value={title}
				class="input"
				placeholder="e.g., What should I focus on this year?"
			/>
		</div>

		<div class="mb-6">
			<label for="decision-option" class="label">Options</label>
			<div class="flex gap-2">
				<input
					id="decision-option"
					type="text"
					bind:value={newOption}
					onkeydown={(e) => e.key === 'Enter' && addOption()}
					class="input"
					placeholder="Add an option"
				/>
				<button type="button" onclick={addOption} class="btn-secondary shrink-0 px-5"> Add </button>
			</div>
		</div>

		{#if options.length > 0}
			<div class="mb-6">
				<div class="flex items-center justify-between mb-3">
					<span class="text-sm font-semibold text-gray-500">
						{options.length}
						{options.length === 1 ? 'option' : 'options'} added
					</span>
					{#if options.length < 2}
						<span class="text-xs text-amber-600 font-medium">Need at least 2 options</span>
					{/if}
				</div>
				<div class="space-y-2">
					{#each options as option (option.id)}
						<div
							transition:fly={{ y: -8, duration: 200 }}
							class="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg border border-gray-100 group hover:border-blue-200 transition-colors duration-150"
						>
							<span class="text-gray-900 font-medium">{option.text}</span>
							<button
								type="button"
								aria-label="Remove option"
								onclick={() => removeOption(option.id)}
								class="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md p-1.5 transition-colors duration-150 opacity-0 group-hover:opacity-100 focus:opacity-100"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg
								>
							</button>
						</div>
					{/each}
				</div>
			</div>
		{/if}

		<button
			type="submit"
			class="btn-primary w-full text-base"
			disabled={title.trim() === '' || options.length < 2}
		>
			Start Arena
		</button>
	</form>
</div>
