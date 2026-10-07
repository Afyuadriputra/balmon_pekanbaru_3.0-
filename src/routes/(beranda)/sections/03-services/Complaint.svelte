<script lang="ts">
	import { ArrowRight, Headphones } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { ServicesData } from '../../data/03-services';
	import ServiceMedia from './ServiceMedia.svelte';

	let { data }: { data: ServicesData['complaint'] } = $props();
</script>

<Card.Root
	class="group relative h-[230px] overflow-hidden rounded-[20px] border-0 py-0 shadow-none
		sm:h-[260px] lg:h-[270px] lg:rounded-[24px]"
>
	<ServiceMedia image={data.image} ratio={data.ratio} label="Pengaduan Gangguan" fill />

	<div class="absolute inset-0 bg-[#071F33]/72" aria-hidden="true"></div>

	<Card.Content class="relative z-10 flex size-full flex-col justify-between p-5 sm:p-7 lg:px-9 lg:py-8">
		<div class="max-w-[31rem]">
			<div class="flex items-center gap-2 text-white/75">
				<Headphones size={14} strokeWidth={1.7} aria-hidden="true" />
				<p class="text-[9px] font-bold uppercase tracking-[.16em]">{data.eyebrow}</p>
			</div>

			<h3
				class="mt-2 max-w-[20ch] text-[clamp(1.45rem,5.5vw,2.65rem)] font-semibold leading-[.98]
					tracking-[-.045em] text-white"
			>
				{data.label}
			</h3>

			<p class="mt-3 max-w-[42ch] text-[11px] leading-[1.55] text-white/78 sm:text-xs">
				{data.description}
			</p>
		</div>

		<Button
			href={data.target.href}
			variant="secondary"
			class="min-h-11 w-fit rounded-full bg-white px-4 text-[11px] font-semibold text-[#102F46]
				shadow-none hover:bg-[#EEF5F8] focus-visible:ring-2 focus-visible:ring-white/80"
		>
			{data.actionLabel}
			<ArrowRight size={14} aria-hidden="true" />
		</Button>
	</Card.Content>
</Card.Root>