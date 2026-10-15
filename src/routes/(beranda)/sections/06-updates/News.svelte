<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import type { UpdatesData } from '../../data/06-updates';
	import NewsCard from './NewsCard.svelte';
	import ProfileVideo from './ProfileVideo.svelte';

	let { data }: { data: UpdatesData['news'] } = $props();
</script>

<section class="min-w-0" aria-labelledby="updates-news-title">
	<!-- 01 / FEATURED -->
	<div class="xl:grid xl:grid-cols-[8fr_5fr] xl:gap-6">
		<ProfileVideo data={data.video} />

		<!-- 02 / NEWS -->
		<div class="mt-7 min-w-0 xl:mt-0">
			<header class="flex items-end justify-between gap-4">
				<div class="min-w-0">
					<div class="flex items-center gap-3">
						<span class="h-px w-5 shrink-0 bg-[#C7942F]" aria-hidden="true"></span>
						<p class="text-[0.625rem] font-bold tracking-[.16em] text-[#1761A0] uppercase">
							{data.eyebrow}
						</p>
					</div>

					<h3
						id="updates-news-title"
						class="mt-2 text-[clamp(1.5rem,5vw,2rem)] leading-[1.02] font-semibold tracking-[-.04em] text-[#102F46]"
					>
						{data.title}
					</h3>
				</div>

				<Button
					href={data.allNews.target.href}
					variant="ghost"
					size="sm"
					class="group/btn min-h-11 shrink-0 rounded-full px-3.5 text-xs font-semibold text-[#1761A0] shadow-none hover:bg-[#EEF5F8] hover:text-[#123F69]"
				>
					<span class="hidden sm:inline">{data.allNews.label}</span>
					<span class="sm:hidden">Semua</span>
					<ArrowRight
						size={14}
						class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
						aria-hidden="true"
					/>
				</Button>
			</header>

			<Separator class="mt-4 bg-[#DFE7EC]" />

			<div
				class="news-rail mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1
					sm:grid sm:grid-cols-3 sm:overflow-visible
					xl:grid-cols-1 xl:gap-3"
				aria-label="Berita dan kegiatan pilihan"
			>
				{#each data.items as item (item.title)}
					<div class="w-[84%] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none">
						<NewsCard {item} />
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.news-rail {
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
	}

	.news-rail::-webkit-scrollbar {
		display: none;
	}
</style>
