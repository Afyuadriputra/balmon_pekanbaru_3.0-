<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { UpdatesData } from '../../data/06-updates';

	type Item = UpdatesData['news']['items'][number];
	let { item }: { item: Item } = $props();
</script>

<Card.Root
	class="group h-full gap-0 overflow-hidden rounded-2xl border-[#E1E9EE] bg-white py-0 shadow-none
		transition-[border-color,background-color,transform,box-shadow] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:border-[#C6D9E4] active:scale-[0.995] motion-reduce:transition-none sm:hover:-translate-y-0.5"
>
	<a
		href={item.target.href}
		data-sveltekit-preload-data="hover"
		class="grid h-full grid-rows-[auto_1fr] focus-visible:ring-2 focus-visible:ring-[#1761A0]/40
			focus-visible:outline-none focus-visible:ring-inset
			xl:grid-cols-[5fr_8fr] xl:grid-rows-1"
	>
		<!-- 01 / MEDIA -->
		<div
			class="relative aspect-[16/9] overflow-hidden bg-[#E7EFF3] xl:aspect-auto xl:min-h-[120px]"
		>
			<img
				src={item.image.source.src}
				alt={item.image.alt}
				width="640"
				height="360"
				loading="lazy"
				decoding="async"
				class="size-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.015]"
			/>
		</div>

		<!-- 02 / CONTENT -->
		<Card.Content class="flex min-w-0 flex-col justify-between gap-4 p-4">
			<div class="min-w-0">
				<p class="text-xs font-bold tracking-[.06em] text-ink-muted uppercase">
					{item.category} · {item.date}
				</p>

				<h4
					class="mt-2 line-clamp-3 text-sm leading-[1.4] font-semibold tracking-[-.018em] text-ink-secondary sm:text-base"
				>
					{item.title}
				</h4>
			</div>

			<div class="flex items-end justify-between gap-3">
				<p class="line-clamp-1 text-xs text-ink-muted">
					{item.source.label}
				</p>

				<span
					aria-hidden="true"
					class="grid size-11 shrink-0 place-items-center rounded-full bg-[#F1F6F8] text-komdigi-link
						transition-colors duration-160 group-hover:bg-komdigi-navy-mid group-hover:text-white"
				>
					<ArrowUpRight
						size={14}
						strokeWidth={1.8}
						class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
					/>
				</span>
			</div>
		</Card.Content>
	</a>
</Card.Root>
