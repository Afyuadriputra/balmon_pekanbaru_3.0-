<script lang="ts">
	import { ArrowUpRight, ImageOff, RadioTower, Users } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { CoverageData } from '../../data/04-coverage';

	type Item = CoverageData['spectrumContext']['items'][number];
	type Target = CoverageData['spectrumContext']['target'];

	let { item, target, number }: { item: Item; target: Target; number: string } = $props();
	let imageFailed = $state(false);

	const badgeClass = $derived(
		item.criticality === 'Kritis'
			? 'bg-[#FFF0EE] text-[#A52828]'
			: item.criticality === 'Tinggi'
				? 'bg-[#FFF4DF] text-[#98610A]'
				: 'bg-[#EAF3FC] text-[#175F9B]'
	);
</script>

<a
	href={target.href}
	target={target.type === 'external' ? '_blank' : undefined}
	rel={target.type === 'external' ? 'noopener noreferrer' : undefined}
	download={target.type === 'file' && target.download ? true : undefined}
	aria-label={`${item.label} — pelajari tugas dan fungsi Balmon`}
	class="group block h-full min-w-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FB4]"
>
	<Card.Root
		class="h-full min-w-0 gap-0 overflow-hidden rounded-xl border-[#DCE7EE] bg-white py-0 shadow-none transition-[border-color,box-shadow,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:-translate-y-0.5 group-hover:border-[#9CC7E2] active:scale-[0.99] motion-reduce:transition-none"
	>
		<div class="relative aspect-[16/9] overflow-hidden bg-[#EAF2F8]">
			{#if !imageFailed && item.image.source.src}
				<img
					src={item.image.source.src}
					alt={item.image.alt}
					width={item.image.width}
					height={item.image.height}
					loading="lazy"
					decoding="async"
					onerror={() => (imageFailed = true)}
					class="size-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.015]"
				/>
			{:else}
				<div class="flex size-full flex-col items-center justify-center gap-2 text-[#607482]">
					<ImageOff size={24} strokeWidth={1.5} aria-hidden="true" />
					<span class="text-xs">Gambar tidak tersedia</span>
				</div>
			{/if}

			<span
				class="absolute top-3 left-3 rounded-md bg-[#102F46]/85 px-2 py-1 text-[10px] font-semibold text-white"
			>
				{number}
			</span>
			<span
				class={`absolute top-3 right-3 rounded-md px-2.5 py-1 text-[10px] font-bold ${badgeClass}`}
			>
				{item.criticality}
			</span>
		</div>

		<Card.Content class="flex min-w-0 flex-1 flex-col gap-2 p-4">
			<div class="flex items-start justify-between gap-2">
				<h4 class="text-[15px] leading-[1.3] font-bold tracking-[-.02em] text-[#102F46]">
					{item.label}
				</h4>
				<ArrowUpRight
					size={17}
					class="shrink-0 text-[#006FB4] transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
			</div>

			<div class="space-y-1.5 text-[11px] leading-[1.5] text-[#526977]">
				<p class="flex items-start gap-2">
					<RadioTower size={14} class="mt-0.5 shrink-0 text-[#006FB4]" aria-hidden="true" />
					<span>{item.serviceCategory}</span>
				</p>
				<p class="flex items-start gap-2">
					<span class="mt-0.5 shrink-0 font-semibold text-[#006FB4]">MHz</span>
					<span>{item.frequencyBand}</span>
				</p>
				<p class="flex items-start gap-2">
					<Users size={14} class="mt-0.5 shrink-0 text-[#006FB4]" aria-hidden="true" />
					<span>{item.userSector}</span>
				</p>
			</div>

			<p class="mt-1 border-t border-[#ECF1F5] pt-3 text-xs leading-[1.6] text-[#607482]">
				{item.description}
			</p>
		</Card.Content>
	</Card.Root>
</a>
