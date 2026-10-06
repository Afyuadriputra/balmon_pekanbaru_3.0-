<script lang="ts">
	import {
		ArrowRight,
		CircleHelp,
		RadioTower,
		ShieldCheck,
		Waves
	} from '@lucide/svelte';

	import { Button } from '$lib/components/ui/button/index.js';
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
	class="w-full shrink-0 overflow-hidden rounded-[16px] border border-white/15 bg-[#052D52]/94 sm:rounded-[18px]"
>
	<div class="grid grid-cols-2 xl:grid-cols-4">
		{#each data as item, index}
			{@const Icon = icons[item.icon]}

			<Button
				href={item.target.href}
				variant="ghost"
				data-sveltekit-preload-data="hover"
				class={[
					'group h-auto min-h-[70px] min-w-0 justify-start overflow-hidden rounded-none px-2.5 py-2.5 text-left whitespace-normal text-white shadow-none transition-colors duration-150 hover:bg-white/[.08] hover:text-white sm:min-h-[78px] sm:px-4 sm:py-3 xl:min-h-[84px] xl:px-5',

					index % 2 === 0
						? 'border-r border-white/12'
						: '',

					index < 2
						? 'border-b border-white/12 xl:border-b-0'
						: '',

					index < data.length - 1
						? 'xl:border-r xl:border-white/12'
						: 'xl:border-r-0'
				]}
			>
				<span
					class="flex size-full min-w-0 items-center gap-2.5 sm:gap-3"
				>
					<!-- Icon -->
					<span
						class={[
							'grid size-8 shrink-0 place-items-center rounded-full sm:size-9',

							item.priority
								? 'bg-[#9B0010] text-white'
								: 'bg-white/10 text-[#6DD2FA]'
						]}
					>
						<Icon
							size={14}
							strokeWidth={1.7}
						/>
					</span>

					<!-- Copy -->
					<span class="min-w-0 flex-1">
						<span
							class={[
								'line-clamp-2 block text-[8.5px] leading-[1.2] font-semibold sm:text-[10px] xl:text-[11px]',

								item.priority
									? 'text-white'
									: 'text-white/90'
							]}
						>
							{item.label}
						</span>

						<span
							class="mt-1 hidden line-clamp-1 text-[8px] leading-[1.35] font-normal text-white/52 sm:block"
						>
							{item.description}
						</span>
					</span>

					<!-- Arrow -->
					<ArrowRight
						size={12}
						strokeWidth={1.7}
						class="hidden shrink-0 text-white/45 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-white sm:block"
					/>
				</span>
			</Button>
		{/each}
	</div>
</nav>