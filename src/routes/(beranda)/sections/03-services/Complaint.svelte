<script lang="ts">
	import { ArrowRight, Clock3, Headphones } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { ServicesData } from '../../data/03-services';
	import MediaFrame from '$lib/components/molecules/MediaFrame.svelte';

	let { data }: { data: ServicesData['complaint'] } = $props();
</script>

<article
	class="group grid min-w-0 grid-cols-1 items-stretch overflow-hidden rounded-2xl bg-linear-to-br from-[#071F33] to-primary-navy text-white lg:grid-cols-12"
>
	<!-- Left 7 Cols: Priority Dispatch Copy -->
	<div class="flex min-w-0 flex-col justify-between gap-5 p-5 sm:gap-7 sm:p-8 lg:col-span-7 lg:p-12">
		<div class="flex flex-col gap-3.5 sm:gap-4">
			<div class="flex flex-wrap items-center gap-2 sm:gap-3">
				<p class="inline-flex items-center gap-2 text-xs font-semibold text-[#FFF0BD] sm:text-[0.8125rem]">
					<Headphones size={16} strokeWidth={1.75} class="shrink-0" aria-hidden="true" />
					{data.eyebrow}
				</p>

				<span
					class="inline-flex items-center rounded-full border border-[#FFF0BD]/30 bg-[#FFF0BD]/15 px-2.5 py-1 text-xs font-semibold text-[#FFF0BD] sm:px-3"
				>
					{data.badge}
				</span>
			</div>

			<h3
				class="text-[clamp(1.375rem,5.2vw,1.875rem)] leading-[1.2] font-bold tracking-[-0.025em] text-balance text-white lg:text-[clamp(1.5rem,2.5vw,2.125rem)] lg:leading-[1.18]"
			>
				{data.label}
			</h3>

			<p class="max-w-[58ch] text-sm leading-[1.65] text-pretty text-white/85 sm:text-[0.9375rem] sm:leading-[1.68]">
				{data.description}
			</p>
		</div>

		<div class="flex flex-col items-start gap-4 sm:gap-6">
			<!-- Single Restrained Glass Chip for slaNotice -->
			<div
				class="inline-flex w-full items-start gap-2.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-[#FFF0BD] backdrop-blur-md sm:w-fit sm:max-w-full sm:px-4"
			>
				<Clock3 size={16} strokeWidth={1.75} class="mt-0.5 shrink-0" aria-hidden="true" />
				<p class="text-xs leading-relaxed font-medium sm:text-sm sm:leading-snug">{data.slaNotice}</p>
			</div>

			<Button
				href={data.target.href}
				variant="secondary"
				aria-label={data.ariaLabel}
				class="group/btn min-h-12 w-full justify-between rounded-lg bg-white px-5 text-[0.8125rem] font-semibold text-primary-navy shadow-none transition-colors duration-160 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-surface-soft active:scale-[0.985] active:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF0BD] motion-reduce:transition-none sm:w-fit sm:justify-center sm:px-6"
			>
				<span class="truncate">{data.actionLabel}</span>
				<ArrowRight
					size={16}
					strokeWidth={1.75}
					class="shrink-0 transition-transform duration-160 ease-[cubic-bezier(0.2,0,0,1)] group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
			</Button>
		</div>
	</div>

	<!-- Right 5 Cols: 21:10 compact visual on mobile, full-height blend on desktop -->
	<div
		class="relative order-first aspect-[21/10] w-full overflow-hidden bg-[#071F33] sm:aspect-video lg:order-last lg:col-span-5 lg:aspect-auto lg:min-h-[300px]"
	>
		<MediaFrame image={data.image} ratio={data.ratio} label={data.label} fill />
		<div
			class="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-[#071F33]/90 to-transparent lg:hidden"
			aria-hidden="true"
		></div>
		<div
			class="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-linear-to-r from-[#071F33] to-transparent lg:block"
			aria-hidden="true"
		></div>
	</div>
</article>