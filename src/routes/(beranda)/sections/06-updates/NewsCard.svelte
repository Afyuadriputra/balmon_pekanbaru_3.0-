<script lang="ts">
	// 01. DEPENDENCIES, PROPS & FALLBACK STATE
	import { ArrowRight, ArrowUpRight, Image as ImageIcon } from '@lucide/svelte';
	import type { UpdatesData } from '../../data/06-updates';

	let { item, variant = 'compact' }: { item: UpdatesData['news']['items'][number]; variant?: 'lead' | 'compact' } = $props();
	let imgFailed = $state(false);
	const isLead = $derived(variant === 'lead');
</script>

<!-- 02. UNOBSTRUCTED EDITORIAL CARD (lead 16:9 / compact 3:2) -->
<article class="group min-w-0">
	<a href={item.target.href} data-sveltekit-preload-data="hover" class={['flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue', isLead ? 'flex-col gap-3.5 sm:gap-4' : 'items-start gap-3.5 sm:gap-4']}>
		<div class={['relative overflow-hidden border border-border-subtle bg-surface-ice', isLead ? 'aspect-video w-full rounded-xl' : 'aspect-[3/2] w-28 shrink-0 rounded-lg sm:w-36']}>
			{#if !imgFailed && item.image.source.src}
				<img src={item.image.source.src} alt={item.image.alt} width={isLead ? 800 : 480} height={isLead ? 450 : 320} loading="lazy" decoding="async" onerror={() => (imgFailed = true)} class="size-full object-cover transition-transform duration-220 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:scale-[1.015] motion-reduce:transition-none" />
			{:else}
				<div class="flex size-full flex-col items-center justify-center gap-1 bg-surface-soft p-2 text-center text-ink-muted">
					<ImageIcon size={isLead ? 24 : 18} strokeWidth={1.6} class="text-komdigi-link" aria-hidden="true" />
					{#if isLead}<span class="text-xs font-semibold text-primary-navy">Foto publikasi belum tersedia</span>{/if}
					<span class="text-xs font-medium tabular-nums">{item.ratio}</span>
				</div>
			{/if}
		</div>

		<div class="flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-2">
			<p class="text-xs font-semibold tracking-[0.04em] text-komdigi-link uppercase tabular-nums">
				{item.category} <span class="text-ink-muted" aria-hidden="true">·</span> <span class="text-ink-muted">{item.date}</span>
			</p>
			<h4 class={['font-bold tracking-[-0.02em] text-balance text-primary-navy transition-colors group-hover:text-komdigi-link group-hover:underline', isLead ? 'text-lg leading-[1.24] sm:text-[1.375rem]' : 'text-sm leading-[1.35] font-semibold sm:text-base']}>
				{item.title}
			</h4>
			{#if isLead && item.excerpt}
				<p class="max-w-[60ch] text-sm leading-[1.65] text-pretty text-ink-body sm:text-[0.9375rem]">{item.excerpt}</p>
			{/if}
			<span class={['inline-flex items-center gap-1 pt-0.5 font-semibold text-komdigi-link', isLead ? 'text-[0.8125rem]' : 'text-xs']}>
				<span>{isLead ? 'Baca selengkapnya' : 'Baca'}</span>
				{#if isLead}
					<ArrowRight size={15} strokeWidth={1.75} class="transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
				{:else}
					<ArrowUpRight size={14} strokeWidth={1.75} class="transition-transform duration-160 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
				{/if}
			</span>
		</div>
	</a>
</article>