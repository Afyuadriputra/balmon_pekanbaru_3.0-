<script lang="ts">
	import { ExternalLink, Play } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { UpdatesData } from '../../data/06-updates';

	let { data }: { data: UpdatesData['news']['video'] } = $props();
</script>

{#if data.source.type === 'youtube'}
	<Card.Root
		class="group relative overflow-hidden rounded-[22px] border-0 bg-[#DCE8EE] py-0 shadow-none"
	>
		<a
			href={data.source.url}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={data.ariaLabel}
			class="relative block aspect-[16/10] overflow-hidden focus-visible:ring-2
				focus-visible:ring-white focus-visible:outline-none focus-visible:ring-inset
				sm:aspect-[16/8] xl:h-full xl:min-h-[390px]"
		>
			<!-- 01 / THUMBNAIL -->
			<img
				src={data.source.thumbnail.source.src}
				alt={data.source.thumbnail.alt}
				width="480"
				height="360"
				loading="lazy"
				decoding="async"
				class="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out
					motion-safe:group-hover:scale-[1.012]"
			/>

			<div class="absolute inset-0 bg-[#071F33]/55" aria-hidden="true"></div>

			<!-- 02 / CONTENT -->
			<div class="absolute inset-0 flex flex-col justify-between p-5 sm:p-7 lg:p-8">
				<div class="flex items-center justify-between gap-4">
					<p class="text-[10px] font-bold tracking-[.16em] text-white/80 uppercase">
						{data.eyebrow}
					</p>

					<span class="inline-flex items-center gap-1.5 text-[10px] font-medium text-white/75">
						YouTube
						<ExternalLink size={12} aria-hidden="true" />
					</span>
				</div>

				<div class="flex items-end justify-between gap-5">
					<h3
						class="max-w-[24ch] text-[clamp(1.5rem,5vw,2.35rem)] leading-[.98] font-semibold
							tracking-[-.045em] text-white"
					>
						{data.title}
					</h3>

					<span
						aria-hidden="true"
						class="grid size-12 shrink-0 place-items-center rounded-full border border-white/35
							bg-white text-[#123F69] transition-transform duration-200
							motion-safe:group-hover:scale-[1.04] sm:size-14"
					>
						<Play size={18} fill="currentColor" class="ml-0.5" />
					</span>
				</div>
			</div>
		</a>
	</Card.Root>
{:else}
	<Card.Root class="overflow-hidden rounded-[22px] border-0 py-0 shadow-none">
		<!-- svelte-ignore a11y_media_has_caption -->
		<video
			src={data.source.src}
			poster={data.source.poster?.source.src}
			controls
			preload="metadata"
			playsinline
			aria-label={data.ariaLabel}
			class="aspect-video w-full bg-[#071F33] object-cover xl:min-h-[390px]"
		></video>
	</Card.Root>
{/if}
