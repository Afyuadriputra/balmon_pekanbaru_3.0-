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
	class="w-full shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-hero-quick-bg/95"
>
	<div class="grid grid-cols-2 xl:grid-cols-4">
		{#each data as item, index (item.label)}
			{@const Icon = icons[item.icon]}

			<Button
				href={item.target.href}
				variant="ghost"
				data-sveltekit-preload-data="hover"
				class={[
					'group h-auto min-h-[60px] min-w-0 cursor-pointer justify-start overflow-hidden rounded-none px-3 py-2 text-left text-xs font-normal tracking-normal whitespace-normal text-white normal-case shadow-none transition-colors duration-150 hover:bg-white/[.08] hover:text-white focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-[#58C7F4] focus-visible:ring-inset sm:min-h-[68px] sm:px-4 sm:py-2.5 xl:min-h-[76px] xl:px-5',

					index % 2 === 0 ? 'border-r border-white/12' : '',

					index < 2 ? 'border-b border-white/12 xl:border-b-0' : '',

					index < data.length - 1 ? 'xl:border-r xl:border-white/12' : 'xl:border-r-0'
				]}
			>
				<span class="flex size-full min-w-0 items-center gap-2.5 sm:gap-3">
					<!-- Icon -->
					<span
						class={[
							'grid size-8 shrink-0 place-items-center rounded-full sm:size-9',
							item.priority ? 'bg-alert-red text-white' : 'bg-white/10 text-[#6DD2FA]'
						]}
						aria-hidden="true"
					>
						<Icon size={15} strokeWidth={1.8} />
					</span>

					<!-- Copy -->
					<span class="min-w-0 flex-1">
						<span
							class="line-clamp-2 block text-xs leading-[1.3] font-semibold text-white/95 sm:text-sm"
						>
							{item.label}
						</span>

						<span
							class="mt-1 line-clamp-1 hidden text-xs leading-[1.35] font-normal text-white/75 sm:block"
						>
							{item.description}
						</span>
					</span>

					<!-- Arrow -->
					<ArrowRight
						size={13}
						strokeWidth={1.8}
						aria-hidden="true"
						class="hidden shrink-0 text-white/65 transition-[color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:text-white motion-reduce:transition-none sm:block"
					/>
				</span>
			</Button>
		{/each}
	</div>
</nav>