<script lang="ts">
	// 01. DEPENDENCIES, PROPS & STATE
	import { ArrowUpRight, ImageOff, RadioTower, Users, Waves } from '@lucide/svelte';
	import type { CoverageData } from '../../data/04-coverage';

	type Item = CoverageData['spectrumContext']['items'][number];
	type Target = CoverageData['spectrumContext']['target'];
	let { item, target, number, featured = false }: { item: Item; target: Target; number: string; featured?: boolean } = $props();
	let imageFailed = $state(false);
	const badgeClass = $derived(
		item.criticality === 'Kritis' ? 'bg-[#FFF0EE] text-alert-red'
		: item.criticality === 'Tinggi' ? 'bg-surface-gold-soft text-gold-accessible'
		: 'bg-surface-soft text-komdigi-link'
	);
</script>

<!-- 02. UNOBSTRUCTED 16:9 SPECTRUM TILE (tanpa badge di atas foto & tanpa prefix MHz hardcoded) -->
<a
	href={target.href}
	target={target.type === 'external' ? '_blank' : undefined}
	rel={target.type === 'external' ? 'noopener noreferrer' : undefined}
	download={target.type === 'file' && target.download ? true : undefined}
	class="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border-subtle bg-background transition-colors duration-160 hover:border-komdigi-blue/40 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue motion-reduce:transition-none"
>
	<div class="relative aspect-video w-full overflow-hidden bg-surface-ice">
		{#if !imageFailed && item.image.source.src}
			<img src={item.image.source.src} alt={item.image.alt} width={item.image.width ?? 640} height={item.image.height ?? 360} loading="lazy" decoding="async" onerror={() => (imageFailed = true)} class="size-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.015] motion-reduce:transition-none" />
		{:else}
			<div class="flex size-full flex-col items-center justify-center gap-1.5 text-ink-muted"><ImageOff size={22} strokeWidth={1.6} aria-hidden="true" /><span class="text-xs font-medium">Gambar tidak tersedia</span></div>
		{/if}
	</div>

	<div class={['flex min-w-0 flex-1 flex-col gap-2.5', featured ? 'p-5 sm:p-6' : 'p-4 sm:p-5']}>
		<div class="flex items-center justify-between gap-2">
			<div class="flex items-center gap-2">
				<span class="text-xs font-semibold text-ink-muted tabular-nums">{number}</span>
				<span class={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}>{item.criticality}</span>
			</div>
			<ArrowUpRight size={16} strokeWidth={1.75} class="shrink-0 text-komdigi-blue transition-transform duration-160 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
		</div>

		<h4 class={['leading-snug font-bold tracking-[-.02em] text-primary-navy', featured ? 'text-lg sm:text-[1.375rem]' : 'text-base sm:text-lg']}>{item.label}</h4>

		<div class={['space-y-1 text-xs leading-relaxed text-ink-body', featured ? 'sm:text-sm' : '']}>
			<p class="flex items-start gap-2"><Waves size={14} strokeWidth={1.75} class="mt-0.5 shrink-0 text-komdigi-blue" aria-hidden="true" /><span class="font-semibold text-komdigi-link tabular-nums">{item.frequencyBand}</span></p>
			<p class="flex items-start gap-2"><RadioTower size={14} strokeWidth={1.75} class="mt-0.5 shrink-0 text-ink-muted" aria-hidden="true" /><span>{item.serviceCategory}</span></p>
			{#if featured}<p class="flex items-start gap-2"><Users size={14} strokeWidth={1.75} class="mt-0.5 shrink-0 text-ink-muted" aria-hidden="true" /><span>{item.userSector}</span></p>{/if}
		</div>

		<p class="mt-auto border-t border-border-light pt-2.5 text-xs leading-[1.6] text-ink-muted sm:text-sm">{item.description}</p>
	</div>
</a>