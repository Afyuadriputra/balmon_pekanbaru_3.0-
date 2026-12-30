<script lang="ts">
	// 01. DEPENDENCIES, PROPS & DERIVED SLOTS
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { UpdatesData } from '../../data/06-updates';
	import NewsCard from './NewsCard.svelte';
	import ProfileVideo from './ProfileVideo.svelte';

	let { data }: { data: UpdatesData['news'] } = $props();
	const lead = $derived(data.items[0]);
	const rest = $derived(data.items.slice(1));
	const publishers = $derived([...new Set(data.items.map((i) => `${i.source.label}, ${i.source.publisher}`))].join(' · '));
</script>

<section class="min-w-0 space-y-10 sm:space-y-12" aria-labelledby="updates-news-title">
	<ProfileVideo data={data.video} />

	<!-- 02. ZONE 3: BROADSHEET 1 + 2 NEWSROOM (1 DOM CTA: top-right sm+, full-width bottom mobile) -->
	<div class="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-x-4 sm:gap-y-6">
		<div class="order-1 min-w-0 space-y-1">
			<p class="text-xs font-semibold tracking-[0.06em] text-komdigi-link uppercase">{data.eyebrow}</p>
			<h3 id="updates-news-title" class="text-[clamp(1.5rem,3vw,2.125rem)] leading-[1.12] font-bold tracking-[-0.03em] text-primary-navy">{data.title}</h3>
		</div>

		<Button href={data.allNews.target.href} variant="outline" class="group active-press order-3 min-h-12 w-full rounded-full border-border-subtle bg-background px-5 text-[0.8125rem] font-semibold text-primary-navy shadow-none transition-colors duration-160 hover:border-primary-navy hover:bg-section-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue sm:order-2 sm:min-h-11 sm:w-fit">
			<span>{data.allNews.label}</span>
			<ArrowRight size={15} strokeWidth={1.75} class="shrink-0 transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
		</Button>

		<div class="order-2 min-w-0 border-t border-border-subtle pt-5 sm:order-3 sm:col-span-2 sm:pt-8">
			{#if lead}
				<div class="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-8">
					<div class="min-w-0 border-b border-border-subtle pb-5 lg:col-span-7 lg:border-b-0 lg:pb-0"><NewsCard item={lead} variant="lead" /></div>
					{#if rest.length > 0}
						<div class="min-w-0 divide-y divide-border-subtle lg:col-span-5 lg:border-l lg:border-border-subtle lg:pl-8">
							{#each rest as item, idx (item.target.href)}
								<div class={idx === 0 ? 'pb-5' : 'py-5'}><NewsCard {item} /></div>
							{/each}
						</div>
					{/if}
				</div>
				<p class="mt-6 border-t border-border-subtle pt-4 text-xs leading-relaxed text-ink-muted">Sumber publikasi resmi: {publishers}</p>
			{:else}
				<div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-section-bg p-4 text-sm text-ink-body">
					<span>Belum ada publikasi berita terbaru.</span>
					<a href={data.allNews.target.href} class="inline-flex min-h-11 items-center font-semibold text-komdigi-link underline underline-offset-4 hover:text-komdigi-blue">Buka arsip berita</a>
				</div>
			{/if}
		</div>
	</div>
</section>