<script lang="ts">
	import { ArrowRight, MapPinned, RadioTower } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';

	import type { HeroData } from '../../data/01-intro';
	import HeroMedia from './HeroMedia.svelte';

	let { data }: { data: HeroData } = $props();
</script>

<section
	id="hero"
	aria-labelledby="hero-title"
	class="relative isolate -mt-[73px] min-h-svh overflow-hidden bg-[#F7FAFC] pt-[73px] xl:-mt-[87px] xl:h-svh xl:pt-[87px]"
>
	<div class="mx-auto w-full max-w-[1680px] px-4 py-5 sm:px-6 sm:py-6 lg:h-full lg:px-8 lg:py-7 xl:px-10">
		<div class="grid w-full grid-cols-4 gap-3 sm:gap-4 lg:h-full lg:grid-cols-12 lg:grid-rows-[repeat(6,minmax(0,1fr))] lg:gap-4 xl:gap-5">

			<!-- 01 -->
			<div class="col-span-4 min-h-[340px] lg:col-span-5 lg:row-span-3 lg:min-h-0">
				<div class="flex size-full flex-col justify-center py-6 sm:py-8 lg:pr-10 xl:pr-14">
					<div class="flex items-center gap-3">
						<span class="h-6 w-[3px] rounded-full bg-[#C7942F]" aria-hidden="true"></span>
						<RadioTower size={15} strokeWidth={1.8} class="shrink-0 text-[#174F82]" />

						<p class="text-[9px] font-bold tracking-[.14em] text-[#174F82] uppercase sm:text-[10px]">
							{data.eyebrow}
						</p>
					</div>

					<h1
						id="hero-title"
						class="mt-5 max-w-[620px] text-[clamp(2.7rem,12vw,4.6rem)] leading-[.9] font-semibold tracking-[-.07em] text-[#0B2F4A] lg:mt-6 lg:text-[clamp(3rem,4vw,5.25rem)]"
					>
						{data.title}
					</h1>

					<p class="mt-5 max-w-[500px] text-[12px] leading-[1.7] font-medium text-[#526977] sm:text-[13px] lg:max-w-[520px] lg:text-[14px]">
						{data.description}
					</p>

					<div class="mt-6 flex flex-wrap items-center gap-3">
						<Button
							href={data.primaryAction.target.href}
							target={data.primaryAction.target.type === 'external' ? '_blank' : undefined}
							rel={data.primaryAction.target.type === 'external' ? 'noopener noreferrer' : undefined}
							size="lg"
							class="group rounded-[10px] bg-[#123F69] px-5 text-[11px] font-semibold text-white shadow-none hover:bg-[#0B3154] sm:text-[12px]"
						>
							{data.primaryAction.label}
							<ArrowRight size={14} class="transition-transform group-hover:translate-x-0.5" />
						</Button>

						<Button
							href={data.secondaryAction.target.href}
							target={data.secondaryAction.target.type === 'external' ? '_blank' : undefined}
							rel={data.secondaryAction.target.type === 'external' ? 'noopener noreferrer' : undefined}
							variant="outline"
							size="lg"
							class="group rounded-[10px] border-[#C9D8E1] bg-white px-5 text-[11px] font-semibold text-[#123F69] shadow-none hover:bg-[#EEF5F8] sm:text-[12px]"
						>
							<MapPinned size={14} />
							{data.secondaryAction.label}
						</Button>
					</div>

					<div class="mt-6 flex items-center gap-3 text-[9px] font-semibold text-[#687D8A] sm:text-[10px]">
						<span class="h-px w-8 bg-[#C7942F]" aria-hidden="true"></span>
						<span>{data.identity}</span>
					</div>
				</div>
			</div>

<!-- Slogan -->
<div class="col-span-2 min-h-[180px] lg:col-span-4 lg:row-span-1 lg:col-start-6 lg:min-h-0">
	<Card.Root class="size-full rounded-[18px] border-[#DCE7EE] bg-white py-0 shadow-none ring-0 sm:rounded-[20px] lg:rounded-[22px]">
		<Card.Content class="grid size-full grid-cols-1 content-center gap-3 p-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-5 sm:p-5">
			<div class="flex items-end gap-2 sm:block">
				<span class="text-[2.4rem] leading-none font-semibold tracking-[-.07em] text-[#123F69]">
					3T
				</span>
				<span class="pb-1 text-[7px] font-bold tracking-[.18em] text-[#1761A0] uppercase sm:mt-1 sm:block sm:pb-0">
					KOMDIGI
				</span>
			</div>

			<div class="min-w-0 border-t border-[#DCE7EE] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
				<p class="text-[clamp(.95rem,1.65vw,1.45rem)] leading-[1.05] font-semibold tracking-[-.035em] text-[#102F46]">
					Terhubung. Tumbuh. Terjaga.
				</p>
			</div>
		</Card.Content>
	</Card.Root>
</div>

			<!-- 03 -->
			<div class="col-span-2 min-h-[180px] lg:col-span-3 lg:row-span-3 lg:col-start-10 lg:row-start-1 lg:min-h-0">
				<HeroMedia slot={data.media.portrait03} />
			</div>

			<!-- 02 -->
			<div class="col-span-4 aspect-video lg:col-span-4 lg:row-span-2 lg:col-start-6 lg:row-start-2 lg:aspect-auto lg:min-h-0">
				<HeroMedia slot={data.media.photo02} priority />
			</div>

			<!-- 04 -->
			<div class="col-span-4 aspect-[4/3] lg:col-span-5 lg:row-span-3 lg:col-start-1 lg:row-start-4 lg:aspect-auto lg:min-h-0">
				<HeroMedia slot={data.media.photo04} />
			</div>

			<!-- 05 -->
			<div class="col-span-4 aspect-video lg:col-span-7 lg:row-span-3 lg:col-start-6 lg:row-start-4 lg:aspect-auto lg:min-h-0">
				<HeroMedia slot={data.media.photo05} />
			</div>

		</div>
	</div>
</section>