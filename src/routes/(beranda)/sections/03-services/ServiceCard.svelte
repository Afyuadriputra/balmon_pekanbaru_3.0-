<script lang="ts">
	import {
		ArrowRight,
		ArrowUpRight,
		ChevronDown,
		FileText,
		MessageCircle,
		Radio
	} from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { ServiceCardItem } from '../../data/03-services';
	import MediaFrame from '$lib/components/molecules/MediaFrame.svelte';

	let { service, index = 1 }: { service: ServiceCardItem; index?: number } = $props();

	const icons = { radio: Radio, 'message-circle': MessageCircle, 'file-text': FileText };
	const Icon = $derived(icons[service.icon as keyof typeof icons] ?? Radio);
	const isExternal = $derived(service.target.type === 'external');
	const rowNumber = $derived(String(index).padStart(2, '0'));

	const badgeStyle = $derived(
		service.badge.variant === 'gold'
			? 'bg-surface-gold-soft text-gold-accessible'
			: service.badge.variant === 'blue'
				? 'bg-surface-soft text-komdigi-link'
				: 'bg-surface-ice text-ink-body'
	);

	const sublabelStyle = $derived(
		service.badge.variant === 'gold'
			? 'text-gold-accessible'
			: service.badge.variant === 'blue'
				? 'text-komdigi-link'
				: 'text-ink-body'
	);
</script>

<article
	class="group grid grid-cols-[minmax(0,1fr)_5.75rem] items-start gap-x-3.5 gap-y-3 border-b border-border-subtle py-5 transition-[background-color,border-color] duration-220 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none min-[390px]:grid-cols-[minmax(0,1fr)_6.5rem] sm:grid-cols-[minmax(0,1fr)_8.75rem] sm:gap-x-5 md:-mx-4 md:grid-cols-[3rem_minmax(0,1fr)_11.5rem_4.5rem] md:items-center md:gap-5 md:px-4 md:py-6 md:hover:border-komdigi-blue/40 md:hover:bg-section-bg lg:grid-cols-12 lg:gap-6 lg:py-8"
>
	<!-- Index Numeral (Tablet & Desktop) -->
	<div class="hidden md:col-start-1 md:row-start-1 md:block lg:col-span-1">
		<span
			class="text-2xl leading-none font-light tracking-[-0.02em] text-ink-muted tabular-nums transition-colors duration-220 group-hover:text-komdigi-blue motion-reduce:transition-none lg:text-[2.25rem]"
		>
			{rowNumber}
		</span>
	</div>

	<!-- Service Content -->
	<div
		class="col-start-1 row-start-1 flex min-w-0 flex-col gap-1.5 sm:gap-2 md:col-start-2 lg:col-span-5 lg:col-start-2"
	>
		<div class="flex flex-wrap items-center gap-2">
			<span class="shrink-0 text-xs font-semibold tracking-wider text-komdigi-blue/80 tabular-nums md:hidden">
				{rowNumber}
			</span>
			<span
				class={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs leading-tight font-semibold sm:px-3 ${badgeStyle}`}
			>
				<Icon size={14} strokeWidth={1.75} class="shrink-0" aria-hidden="true" />
				<span class="min-w-0">{service.badge.text}</span>
			</span>
		</div>

		<h4
			class="text-[1.0625rem] leading-[1.28] font-bold tracking-[-0.02em] text-primary-navy sm:text-[1.375rem] sm:leading-[1.2] sm:tracking-[-0.025em]"
		>
			{service.label}
		</h4>

		<p class={`text-xs leading-snug font-semibold sm:text-[0.8125rem] ${sublabelStyle}`}>
			{service.sublabel}
		</p>

		<p class="hidden max-w-[56ch] text-sm leading-[1.6] text-pretty text-ink-body md:block">
			{service.description}
		</p>

		<p class="hidden pt-1 text-xs leading-snug font-semibold text-ink-muted md:block">
			{service.sla}
		</p>
	</div>

	<!-- Single 4:3 Thumbnail Across All Viewports -->
	<div
		class="col-start-2 row-start-1 flex justify-end md:col-start-3 lg:col-span-4 lg:col-start-7"
	>
		<div
			class="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-border-subtle bg-surface-ice md:w-44 lg:w-56"
		>
			<MediaFrame image={service.image} ratio={service.ratio} label={service.label} fill />
		</div>
	</div>

	<!-- Mobile Progressive Disclosure with Explicit Signifier -->
	<details class="group/details col-span-2 row-start-2 text-ink-body md:hidden">
		<summary
			class="flex min-h-11 w-full cursor-pointer list-none items-center justify-between gap-2 rounded-lg bg-section-bg px-3.5 text-[0.8125rem] font-semibold text-komdigi-blue transition-colors active:bg-surface-soft group-open/details:rounded-b-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue [&::-webkit-details-marker]:hidden"
		>
			<span>Lihat rincian layanan</span>
			<ChevronDown
				size={16}
				strokeWidth={1.75}
				class="shrink-0 transition-transform duration-160 ease-[cubic-bezier(0.2,0,0,1)] group-open/details:rotate-180 motion-reduce:transition-none"
				aria-hidden="true"
			/>
		</summary>
		<p class="rounded-b-lg bg-section-bg px-3.5 pt-0.5 pb-3.5 text-sm leading-[1.65] text-ink-body">
			{service.description}
		</p>
	</details>

	<!-- Action Area: Full-width thumb button on mobile, circular icon trigger on md+ -->
	<div
		class="col-span-2 row-start-3 flex flex-col gap-2 pt-0.5 md:col-span-1 md:col-start-4 md:row-start-1 md:items-end md:justify-center md:gap-1.5 md:pt-0 lg:col-span-2 lg:col-start-11"
	>
		<div class="flex flex-wrap items-center justify-between gap-2 md:hidden">
			<p class="min-w-0 text-xs leading-snug font-semibold text-ink-muted">
				{service.sla}
			</p>
			{#if isExternal}
				<span class="shrink-0 text-xs font-medium text-ink-muted">↗ Tab baru</span>
			{/if}
		</div>

		<Button
			href={service.target.href}
			target={isExternal ? '_blank' : undefined}
			rel={isExternal ? 'noopener noreferrer' : undefined}
			variant="secondary"
			aria-label={`Buka ${service.label}${isExternal ? ' di tab baru' : ''}`}
			class="min-h-12 w-full justify-between gap-2 rounded-lg bg-surface-soft px-4 text-[0.8125rem] font-semibold text-komdigi-link shadow-none transition-colors duration-160 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.985] active:bg-komdigi-blue active:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-komdigi-blue motion-reduce:transition-none md:size-12 md:w-12 md:justify-center md:rounded-full md:p-0 md:text-komdigi-blue md:group-hover:bg-komdigi-blue md:group-hover:text-white"
		>
			<span class="min-w-0 truncate md:hidden">Buka {service.badge.text}</span>
			{#if isExternal}
				<ArrowUpRight
					size={18}
					strokeWidth={1.75}
					class="shrink-0 transition-transform duration-160 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none md:size-5"
					aria-hidden="true"
				/>
			{:else}
				<ArrowRight
					size={18}
					strokeWidth={1.75}
					class="shrink-0 transition-transform duration-160 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none md:size-5"
					aria-hidden="true"
				/>
			{/if}
		</Button>

		{#if isExternal}
			<span class="hidden text-xs font-medium whitespace-nowrap text-ink-muted md:block" aria-hidden="true">
				↗ Tab baru
			</span>
		{/if}
	</div>
</article>