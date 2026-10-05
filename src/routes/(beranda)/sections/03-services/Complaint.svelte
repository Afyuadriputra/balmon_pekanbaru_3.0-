<script lang="ts">
	import { ArrowRight, Headphones } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { ServicesData } from '../../data/03-services';
	import ServiceMedia from './ServiceMedia.svelte';

	let { data }: { data: ServicesData['complaint'] } = $props();
</script>

<Card.Root class="group relative h-[280px] overflow-hidden rounded-[22px] border-0 py-0 shadow-none sm:h-[300px] lg:h-[270px] lg:rounded-[24px]">
	<ServiceMedia image={data.image} ratio={data.ratio} label="Pengaduan Gangguan" fill />

	<div class="absolute inset-0 bg-gradient-to-r from-[#071F33]/92 via-[#071F33]/48 to-transparent"></div>

	<Card.Content class="relative z-10 flex size-full flex-col justify-center p-5 sm:p-7 lg:px-10">
		<div class="flex items-center gap-2 text-white/65">
			<Headphones size={13} strokeWidth={1.7} />
			<p class="text-[8px] font-bold tracking-[.17em] uppercase">{data.eyebrow}</p>
		</div>

		<h3 class="mt-2 max-w-[420px] text-[clamp(1.6rem,2.4vw,2.7rem)] leading-[.96] font-semibold tracking-[-.04em] text-white">
			{data.label}
		</h3>

		<p class="mt-3 max-w-[380px] text-[10px] leading-[1.5] text-white/70 sm:text-[11px]">
			{data.description}
		</p>

		<Button
			href={data.target.href}
			variant="secondary"
			class="mt-5 h-10 w-fit rounded-full bg-white px-4 text-[10px] font-semibold text-[#102F46] shadow-none hover:bg-[#EEF5F8]"
		>
			{data.actionLabel}
			<ArrowRight size={13} />
		</Button>
	</Card.Content>
</Card.Root>