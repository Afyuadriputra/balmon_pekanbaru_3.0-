<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import type { UpdatesData } from '../../data/06-updates';

	import ProfileVideo from './ProfileVideo.svelte';
	import NewsCard from './NewsCard.svelte';

	let { data }: { data: UpdatesData['news'] } = $props();
</script>

<div class="min-w-0">
	<!-- Video -->
	<ProfileVideo data={data.video} />

	<!-- News -->
	<div class="mt-6 sm:mt-7">
		<div class="flex min-w-0 items-end justify-between gap-4">
			<div class="min-w-0">
				<div class="flex items-center gap-3">
					<span class="h-px w-5 shrink-0 bg-[#C7942F]" aria-hidden="true"></span>
					<p class="truncate text-[8px] font-bold tracking-[.18em] text-[#1761A0] uppercase">
						{data.eyebrow}
					</p>
				</div>

				<h3 class="mt-2 text-[clamp(1.45rem,5vw,2rem)] leading-none font-semibold tracking-[-.04em] text-[#102F46]">
					{data.title}
				</h3>
			</div>

			<Button
				href={data.allNews.target.href}
				variant="ghost"
				size="sm"
				class="h-9 shrink-0 rounded-full px-3 text-[9px] font-semibold text-[#1761A0] shadow-none hover:bg-[#EEF5F8] hover:text-[#123F69]"
			>
				<span class="hidden sm:inline">{data.allNews.label}</span>
				<span class="sm:hidden">Semua</span>
				<ArrowRight size={12} />
			</Button>
		</div>

		<Separator class="mt-4 bg-[#DFE7EC]" />

		<!-- Mobile rail / desktop grid -->
		<div class="news-rail mt-3 flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-1 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0">
			{#each data.items as item}
				<div class="w-[82%] max-w-[330px] shrink-0 snap-start first:ml-0 sm:w-auto sm:max-w-none">
					<NewsCard {item} />
				</div>
			{/each}
		</div>
	</div>
</div>

<style>
	.news-rail {
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
	}

	.news-rail::-webkit-scrollbar {
		display: none;
	}
</style>