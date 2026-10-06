<script lang="ts">
	import { Play } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { UpdatesData } from '../../data/06-updates';

	let { data }: { data: UpdatesData['news']['video'] } = $props();
</script>

{#if data.source.type === 'youtube'}
	<Card.Root class="group relative overflow-hidden rounded-[22px] border-0 bg-[#DCE8EE] py-0 shadow-none">
		<a href={data.source.url} target="_blank" rel="noopener noreferrer"
			aria-label={data.ariaLabel}
			class="relative block aspect-video sm:aspect-[16/8] lg:aspect-[16/7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70">

			<img src={data.source.thumbnail.source.src} alt={data.source.thumbnail.alt}
				loading="lazy" decoding="async"
				class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]" />

			<div class="absolute inset-0 bg-gradient-to-r from-[#071F33]/78 via-[#071F33]/20 to-transparent"></div>

			<div class="absolute inset-0 flex items-center justify-between gap-5 p-5 sm:p-7 lg:p-8">
				<div class="min-w-0 self-start sm:self-center">
					<p class="text-[8px] font-bold tracking-[.18em] text-white/70 uppercase">
						{data.eyebrow}
					</p>

					<h3 class="mt-2 max-w-[390px] text-[clamp(1.35rem,3vw,2.15rem)] leading-[.98] font-semibold tracking-[-.04em] text-white">
						{data.title}
					</h3>
				</div>

				<span aria-hidden="true"
					class="grid size-12 shrink-0 place-items-center rounded-full border border-white/35 bg-white/12 text-white backdrop-blur-sm transition duration-200 group-hover:bg-white group-hover:text-[#123F69] sm:size-14">
					<Play size={18} fill="currentColor" class="ml-0.5" />
				</span>
			</div>
		</a>
	</Card.Root>
{:else}
	<Card.Root class="overflow-hidden rounded-[22px] border-0 py-0 shadow-none">
		<!-- svelte-ignore a11y_media_has_caption -->
		<video src={data.source.src} poster={data.source.poster?.source.src} controls preload="metadata"
			playsinline aria-label={data.ariaLabel} class="aspect-video w-full object-cover lg:aspect-[16/7]"></video>
	</Card.Root>
{/if}