<script lang="ts">
	import {
		ArrowUpRight,
		CircleHelp,
		RadioTower,
		ShieldCheck,
		Waves
	} from '@lucide/svelte';

	import type { QuickAccessData } from '../../data/01-intro';

	let { data }: { data: QuickAccessData } = $props();

	const icons = {
		waves: Waves,
		'shield-check': ShieldCheck,
		'radio-tower': RadioTower,
		'circle-help': CircleHelp
	} as const;
</script>

<nav
	aria-label="Akses cepat"
	class="relative bg-white px-4 sm:px-6 lg:px-8 xl:px-10"
>
	<div
		class="
			mx-auto
			grid
			max-w-[1680px]
			grid-cols-2
			border-y border-[#DCE7EE]
			lg:grid-cols-4
		"
	>
		{#each data as item, index}
			{@const Icon = icons[item.icon]}

			<a
				href={item.target.href}
				target={item.target.type === 'external'
					? '_blank'
					: undefined}
				rel={item.target.type === 'external'
					? 'noopener noreferrer'
					: undefined}
				download={item.target.type === 'file' &&
				item.target.download
					? true
					: undefined}
				data-sveltekit-preload-data="hover"
				class={[
					'group relative flex min-h-[118px] items-center gap-3 px-3 py-5 transition-colors duration-200 hover:bg-[#F4F8FA] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1761A0]/30 sm:px-5',
					index % 2 === 0
						? 'border-r border-[#DCE7EE]'
						: '',
					index < 2
						? 'border-b border-[#DCE7EE] lg:border-b-0'
						: '',
					index < data.length - 1
						? 'lg:border-r lg:border-[#DCE7EE]'
						: 'lg:border-r-0'
				]}
			>
				<span
					class={[
						'grid size-9 shrink-0 place-items-center rounded-[10px]',
						item.priority
							? 'bg-[#9B0010]/8 text-[#9B0010]'
							: 'bg-[#EAF3F8] text-[#1761A0]'
					]}
				>
					<Icon
						size={17}
						strokeWidth={1.8}
					/>
				</span>

				<span class="min-w-0 flex-1">
					<span
						class={[
							'block text-[11px] leading-[1.2] font-bold tracking-[-0.02em] sm:text-[12px]',
							item.priority
								? 'text-[#831522]'
								: 'text-[#17344A]'
						]}
					>
						{item.label}
					</span>

					<span
						class="
							mt-1.5
							block
							max-w-[190px]
							text-[9px]
							leading-[1.45]
							text-[#6A7E8A]
							sm:text-[10px]
						"
					>
						{item.description}
					</span>
				</span>

				<ArrowUpRight
					size={14}
					strokeWidth={1.7}
					class="
						shrink-0
						text-[#8195A1]
						transition-transform
						duration-200
						group-hover:translate-x-0.5
						group-hover:-translate-y-0.5
						group-hover:text-[#1761A0]
					"
				/>
			</a>
		{/each}
	</div>
</nav>