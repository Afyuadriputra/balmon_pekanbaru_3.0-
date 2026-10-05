<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { ServicesData } from '../../data/03-services';
	import ServiceMedia from './ServiceMedia.svelte';

	let { data }: { data: ServicesData['services']['measurement'] } = $props();
</script>

<Card.Root class="group relative h-[280px] overflow-hidden rounded-[22px] border-0 py-0 shadow-none sm:h-[310px] lg:h-full lg:min-h-[320px] lg:rounded-[24px]">
	<ServiceMedia image={data.image} ratio={data.ratio} label="Permohonan Pengukuran" fill />

	<div class="absolute inset-0 bg-gradient-to-r from-[#092C47]/82 via-[#092C47]/28 to-transparent"></div>

	<Card.Content class="relative z-10 flex size-full flex-col justify-center p-5 sm:p-7 lg:p-8">
		<p class="text-[8px] font-bold tracking-[.17em] text-white/70 uppercase">{data.eyebrow}</p>

		<h3 class="mt-2 max-w-[300px] text-[clamp(1.55rem,2.2vw,2.5rem)] leading-[.96] font-semibold tracking-[-.045em] text-white">
			{data.title}
		</h3>

		<p class="mt-3 max-w-[300px] text-[10px] leading-[1.5] text-white/70 sm:text-[11px]">
			{data.description}
		</p>

		<Button
			href={data.target.href}
			size="icon"
			variant="outline"
			class="mt-5 size-10 rounded-full border-white/50 bg-transparent text-white shadow-none hover:bg-white hover:text-[#123F69]"
			aria-label={`Buka ${data.title}`}
		>
			<ArrowRight size={15} />
		</Button>
	</Card.Content>
</Card.Root>