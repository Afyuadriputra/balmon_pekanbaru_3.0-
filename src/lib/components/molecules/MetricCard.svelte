<script lang="ts">
	import type { Component } from 'svelte';
	import * as Card from '$lib/components/ui/card/index.js';

	let {
		value,
		label,
		description,
		meta,
		icon: Icon,
		variant = 'compact'
	}: {
		value: string;
		label: string;
		description?: string;
		meta?: string;
		icon?: Component<{ size?: number; strokeWidth?: number }>;
		variant?: 'compact' | 'detailed';
	} = $props();
</script>

{#if variant === 'detailed'}
	<Card.Root
		class="group h-full min-w-0 gap-0 rounded-xl border-border-subtle bg-white py-0 shadow-none transition-[border-color,box-shadow,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:border-[#A9CEE5] motion-reduce:transition-none sm:hover:-translate-y-0.5"
	>
		<Card.Content class="flex h-full min-h-[150px] flex-col p-3.5 sm:min-h-[172px] sm:p-5">
			{#if Icon || meta}
				<div class="flex items-start justify-between gap-2">
					{#if Icon}
						<span
							class="grid size-9 shrink-0 place-items-center rounded-lg bg-surface-soft text-komdigi-blue"
							aria-hidden="true"
						>
							<Icon size={19} strokeWidth={1.8} />
						</span>
					{/if}
					{#if meta}
						<span class="text-right text-[0.625rem] font-semibold tracking-wide text-muted-text"
							>{meta}</span
						>
					{/if}
				</div>
			{/if}

			<div class="mt-auto pt-4">
				<p
					class="text-[clamp(1.35rem,4.8vw,2.15rem)] leading-tight font-bold tracking-[-.045em] break-words text-primary-navy tabular-nums"
				>
					{value}
				</p>
				<p
					class="mt-1.5 max-w-[29ch] text-[0.6875rem] leading-[1.5] font-medium text-muted-text sm:text-xs"
				>
					{label}
				</p>
			</div>
		</Card.Content>
	</Card.Root>
{:else}
	<Card.Root class="h-full min-w-0 gap-0 rounded-xl border-border-subtle bg-white py-0 shadow-none">
		<Card.Content class="flex h-full flex-col justify-center p-3 sm:p-4">
			<p
				class="text-[clamp(1.15rem,3.8vw,1.55rem)] leading-tight font-bold tracking-[-.04em] break-words text-komdigi-blue tabular-nums"
			>
				{value}
			</p>
			<p class="mt-1 text-[0.6875rem] leading-snug font-semibold text-primary-navy">{label}</p>
			{#if description}
				<p class="mt-1 text-[0.625rem] leading-[1.45] text-[#607482]">{description}</p>
			{/if}
		</Card.Content>
	</Card.Root>
{/if}
