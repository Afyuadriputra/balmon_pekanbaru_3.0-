<script lang="ts">
	import { ArrowRight, CircleHelp, RadioTower, ShieldCheck, Waves } from '@lucide/svelte';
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
	class="relative bg-[#F3F7F9] px-4 py-5 sm:px-6 lg:px-8 lg:py-6 xl:px-10"
>
	<div class="mx-auto grid max-w-[1380px] grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-4">
		{#each data as item}
			{@const Icon = icons[item.icon]}

			<Button
				href={item.target.href}
				target={item.target.type === 'external' ? '_blank' : undefined}
				rel={item.target.type === 'external' ? 'noopener noreferrer' : undefined}
				variant="ghost"
				data-sveltekit-preload-data="hover"
				class="
					group relative h-auto min-h-[112px] min-w-0
					overflow-hidden rounded-[22px]
					border border-white/90
					bg-white/65
					p-3 text-left
					shadow-[0_6px_24px_rgba(25,65,90,.06)]
					backdrop-blur-xl
					transition-all duration-200
					hover:-translate-y-px hover:bg-white/90
					hover:shadow-[0_10px_28px_rgba(25,65,90,.09)]
					sm:min-h-[120px] sm:p-4
					lg:min-h-[108px] lg:rounded-[24px]
					supports-[backdrop-filter]:bg-white/60
				"
			>
				<span class="flex size-full min-w-0 flex-col justify-between gap-3">
					<span class="flex w-full items-start justify-between gap-2">
						<span
							class={[
								'grid size-9 shrink-0 place-items-center rounded-full border border-white/90 bg-white/75 shadow-[0_2px_10px_rgba(24,62,86,.05)] transition-transform duration-200 group-hover:scale-[1.04]',
								item.priority ? 'text-[#9B0010]' : 'text-[#1761A0]'
							]}
						>
							<Icon size={16} strokeWidth={1.7} />
						</span>

						<span
							class="
								grid size-7 shrink-0 place-items-center
								rounded-full border border-[#DCE7EE]/80
								bg-white/60 text-[#8397A2]
								transition-all duration-200
								group-hover:bg-white
								group-hover:text-[#1761A0]
							"
						>
							<ArrowRight
								size={13}
								strokeWidth={1.7}
								class="transition-transform duration-200 group-hover:translate-x-0.5"
							/>
						</span>
					</span>

					<span class="min-w-0">
						<span
							class={[
								'block text-[11px] leading-[1.2] font-semibold tracking-[-.02em] sm:text-[12px]',
								item.priority ? 'text-[#831522]' : 'text-[#17344A]'
							]}
						>
							{item.label}
						</span>

						<span
							class="mt-1 block whitespace-normal text-[9px] leading-[1.4] font-normal text-[#687D8A] sm:text-[10px]"
						>
							{item.description}
						</span>
					</span>
				</span>
			</Button>
		{/each}
	</div>
</nav>