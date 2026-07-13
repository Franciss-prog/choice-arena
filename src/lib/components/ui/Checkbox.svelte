<script lang="ts">
	let {
		checked = $bindable(false),
		label,
		description
	}: { checked?: boolean; label: string; description: string } = $props();
</script>

<label
	class={'flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 ' +
		(checked
			? 'border-blue-500 bg-blue-50/50'
			: 'bg-gray-50 border-gray-200 hover:border-blue-300')}
>
	<div
		class={'w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 shrink-0 ' +
			(checked ? 'bg-blue-600 border-blue-600' : 'border-gray-300')}
	>
		{#if checked}
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="12"
				height="12"
				viewBox="0 0 24 24"
				fill="none"
				stroke="white"
				stroke-width="3"
				stroke-linecap="round"
				stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg
			>
		{/if}
	</div>
	<input type="checkbox" bind:checked class="sr-only" />
	<div>
		<div class="font-medium text-gray-900">{label}</div>
		<div class="text-sm text-gray-500">{description}</div>
	</div>
</label>
