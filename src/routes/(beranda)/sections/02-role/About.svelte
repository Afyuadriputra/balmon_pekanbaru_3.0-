<script lang="ts">
	// 01. DEPENDENCIES, STATE & HELPER
	import { ArrowDown, ArrowRight } from '@lucide/svelte';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import MediaPlaceholder from '$lib/components/molecules/MediaPlaceholder.svelte';
	import type { RoleData } from '../../data/02-role';

	let { data }: { data: RoleData['about'] } = $props();
	let imgFailed = $state(false);
	const hasImage = $derived(Boolean(data.image?.source.src) && !imgFailed);
	const splitStat = (raw: string) => {
		const m = raw.trim().match(/^([0-9][0-9.,%]*)\s*(.*)$/);
		return m ? { num: m[1], unit: m[2] } : { num: raw.trim(), unit: '' };
	};
</script>

<!-- 02. ZONE 1: KEYNOTE OPENING & PANORAMA 2.4:1 (tanpa kabut putih/overlay teks) -->
<div class="mx-auto w-full max-w-[1280px] min-w-0 bg-background px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-14 lg:px-8 lg:pt-20 lg:pb-16">
	<header class="mx-auto flex max-w-4xl flex-col items-start gap-4 text-left sm:gap-5 md:items-center md:text-center">
		<Eyebrow text={data.eyebrow} class="md:justify-center" />
		<h2 id="about-title" class="text-[clamp(2rem,6vw,4.75rem)] leading-[1.03] font-bold tracking-[-.045em] text-balance text-primary-navy">
			{data.title.first}<span class="block text-komdigi-blue">{data.title.second}</span>
		</h2>
		<p class="max-w-[64ch] text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">{data.description}</p>

		<div class="flex w-full flex-col gap-2 pt-1 sm:w-auto sm:flex-row sm:items-center sm:justify-center sm:gap-3">
			<a href={data.action.target.href} data-sveltekit-preload-data="hover" class="group active-press inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-komdigi-blue px-7 py-3 text-sm font-semibold text-white transition-colors duration-160 hover:bg-komdigi-royal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-komdigi-blue motion-reduce:transition-none sm:w-auto">
				<span>{data.action.label}</span><ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" class="transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none" />
			</a>
			<a href="#territory-metrics" class="group active-press inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-komdigi-link transition-colors duration-160 hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-komdigi-blue sm:w-auto">
				<span>Lihat cakupan wilayah</span><ArrowDown size={15} strokeWidth={1.75} aria-hidden="true" class="transition-transform duration-160 group-hover:translate-y-0.5 motion-reduce:transition-none" />
			</a>
		</div>
	</header>

	<figure class="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-ice sm:mt-12 sm:aspect-[24/10]">
		{#if hasImage && data.image}
			<img src={data.image.source.src} alt={data.image.alt} width={data.image.width ?? 1942} height={data.image.height ?? 809} loading="lazy" decoding="async" onerror={() => (imgFailed = true)} class="size-full object-cover object-center" />
		{:else}
			<MediaPlaceholder ratio="2.4 : 1" label="Gedung Balmon Pekanbaru" />
		{/if}
	</figure>
</div>

<!-- 03. ZONE 2: TERRITORY SPEC RIBBON (mobile 2+1, desktop 3 kolom sejajar) -->
<div id="territory-metrics" class="scroll-mt-20 border-y border-border-subtle bg-section-bg">
	<dl aria-label="Cakupan wilayah kerja Balmon Pekanbaru" class="mx-auto grid w-full max-w-[1280px] min-w-0 grid-cols-2 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-border-subtle lg:px-8">
		{#each data.territoryMetrics as metric, i (metric.label)}
			{@const stat = splitStat(metric.value)}
			{@const hint = metric.hint && metric.hint.trim() !== metric.value.trim() ? metric.hint : ''}
			<div class={['min-w-0', i === 0 ? 'border-r border-b border-border-subtle py-5 pr-3 sm:pr-5 md:border-r-0 md:border-b-0 md:py-12 md:pr-8' : i === 1 ? 'border-b border-border-subtle py-5 pl-3 sm:pl-5 md:border-b-0 md:px-8 md:py-12' : 'col-span-2 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 py-5 md:col-span-1 md:block md:py-12 md:pl-8']}>
				<dt class="text-xs font-semibold tracking-[0.04em] text-ink-muted uppercase sm:text-[0.8125rem]">{metric.label}</dt>
				<dd class={['font-bold tracking-[-.035em] text-komdigi-blue tabular-nums leading-none', i === 2 ? 'text-right text-[clamp(1.625rem,5vw,2.75rem)] md:mt-2 md:text-left' : 'mt-1.5 text-[clamp(1.625rem,5vw,2.75rem)] md:mt-2']}>
					{stat.num}{#if stat.unit}<span class="ml-1 text-[clamp(0.875rem,2vw,1.375rem)] font-semibold tracking-tight text-primary-navy">{stat.unit}</span>{/if}
				</dd>
				{#if hint}<p class={['text-xs leading-relaxed text-pretty text-ink-body sm:text-sm md:mt-2', i === 2 ? 'col-span-2' : 'mt-1.5']}>{hint}</p>{/if}
			</div>
		{/each}
	</dl>
</div>