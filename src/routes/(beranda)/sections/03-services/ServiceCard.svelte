<script lang="ts">
	import { ArrowRight, FileText, MessageCircle, Radio } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { ServiceCardItem } from '../../data/03-services';
	import MediaFrame from '$lib/components/molecules/MediaFrame.svelte';

	let { service }: { service: ServiceCardItem } = $props();

	const icons = { radio: Radio, 'message-circle': MessageCircle, 'file-text': FileText };
	const Icon = $derived(icons[service.icon as keyof typeof icons] ?? Radio);
	const badgeStyle = $derived(
		service.badge.variant === 'gold'
			? 'bg-[#FFF3D6] text-[#805A10]'
			: service.badge.variant === 'blue'
				? 'bg-[#E7F2FC] text-[#075C9A]'
				: 'bg-[#EEF2F5] text-[#415763]'
	);
</script>

<Card.Root
	class="group grid min-w-0 grid-cols-[96px_minmax(0,1fr)] gap-0 overflow-hidden rounded-2xl border border-[#DCE7EE] bg-white py-0 shadow-none transition-[border-color,box-shadow,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:border-[#B9D5E7] active:scale-[0.995] motion-reduce:transition-none sm:flex sm:h-full sm:flex-col sm:hover:-translate-y-0.5"
>
	<div class="relative min-h-[130px] overflow-hidden sm:h-[165px] sm:min-h-0">
		<MediaFrame image={service.image} ratio={service.ratio} label={service.label} />
	</div>

	<Card.Content class="flex min-w-0 flex-col p-3 sm:flex-1 sm:p-5">
		<div class="flex flex-wrap items-center gap-2">
			<span
				class="grid size-8 shrink-0 place-items-center rounded-lg bg-[#EAF3FA] text-[#006FB4]"
				aria-hidden="true"
			>
				<Icon size={17} strokeWidth={1.8} />
			</span>
			<span
				class={`max-w-full rounded-full px-2 py-1 text-[0.625rem] leading-tight font-semibold ${badgeStyle}`}
				>{service.badge.text}</span
			>
		</div>

		<h3
			class="mt-2 text-[0.8125rem] leading-[1.25] font-semibold tracking-[-.025em] text-[#102F46] sm:text-base"
		>
			{service.label}
		</h3>
		<p class="mt-1 text-[0.6875rem] leading-snug text-[#607482] sm:text-xs">{service.sublabel}</p>

		<p class="mt-3 hidden text-xs leading-[1.65] text-[#526977] sm:block">
			{service.description}
		</p>

		<details class="mt-1 text-xs text-[#526977] sm:hidden">
			<summary
				class="flex min-h-11 cursor-pointer items-center text-[0.6875rem] font-semibold text-[#006FB4]"
				>Lihat rincian layanan</summary
			>
			<p class="pb-2 leading-[1.6]">{service.description}</p>
		</details>

		<div
			class="mt-auto flex items-center justify-between gap-2 border-t border-[#EAF0F4] pt-3 sm:mt-5"
		>
			<p class="min-w-0 text-[0.625rem] leading-snug font-semibold text-[#1761A0] sm:text-xs">
				{service.sla}
			</p>
			<Button
				href={service.target.href}
				target={service.target.type === 'external' ? '_blank' : undefined}
				rel={service.target.type === 'external' ? 'noopener noreferrer' : undefined}
				size="icon"
				variant="secondary"
				aria-label={`Buka ${service.label}${service.target.type === 'external' ? ' di tab baru' : ''}`}
				class="size-11 shrink-0 rounded-full bg-[#EAF3FA] text-[#006FB4] shadow-none hover:bg-[#006FB4] hover:text-white"
			>
				<ArrowRight
					size={17}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
			</Button>
		</div>
	</Card.Content>
</Card.Root>
