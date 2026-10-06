<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { UpdatesData } from '../../data/06-updates';

	type Item = UpdatesData['news']['items'][number];
	let { item }: { item: Item } = $props();
</script>

<Card.Root
	class="group h-full gap-0 overflow-hidden rounded-[18px] border-[#E1E9EE] bg-white py-0 shadow-none transition-colors duration-200 hover:border-[#CFE0E9]"
>
	<a
		href={item.target.href}
		target={item.target.type === 'external' ? '_blank' : undefined}
		rel={item.target.type === 'external' ? 'noopener noreferrer' : undefined}
		download={item.target.type === 'file' && item.target.download ? true : undefined}
		data-sveltekit-preload-data="hover"
		class="block size-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1761A0]/30"
	>
		<!-- Media -->
		<div class="relative aspect-[16/8] overflow-hidden bg-[#E7EFF3] sm:aspect-[16/7]">
			<img
				src={item.image.source.src}
				alt={item.image.alt}
				loading="lazy"
				decoding="async"
				class="size-full object-cover object-center transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.015]"
			/>
		</div>

		<!-- Content -->
		<Card.Content
			class="grid min-h-[96px] grid-cols-[minmax(0,1fr)_auto] items-end gap-3 p-3.5 sm:min-h-[106px] sm:p-4"
		>
			<div class="min-w-0">
				<p class="text-[7px] font-semibold tracking-[.08em] text-[#71838E] uppercase sm:text-[8px]">
					{item.date}
				</p>

				<h4 class="mt-1.5 line-clamp-2 text-[11px] leading-[1.25] font-semibold tracking-[-.018em] text-[#17344A] sm:text-[12px]">
					{item.title}
				</h4>
			</div>

			<span
				aria-hidden="true"
				class="grid size-8 shrink-0 place-items-center rounded-full bg-[#F2F6F8] text-[#1761A0] transition-colors duration-200 group-hover:bg-[#123F69] group-hover:text-white"
			>
				<ArrowRight
					size={13}
					strokeWidth={1.7}
					class="transition-transform duration-200 group-hover:translate-x-0.5"
				/>
			</span>
		</Card.Content>
	</a>
</Card.Root>