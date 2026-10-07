<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { ServicesData } from '../../data/03-services';
	import ServiceMedia from './ServiceMedia.svelte';

	let { data }: { data: ServicesData['services']['measurement'] } = $props();
</script>

<Card.Root
	class="group relative h-[230px] overflow-hidden rounded-[20px] border-0 py-0 shadow-none
		sm:h-[270px] lg:h-full lg:min-h-[320px] lg:rounded-[24px]"
>
	<ServiceMedia image={data.image} ratio={data.ratio} label="Permohonan Pengukuran" fill />

	<div class="absolute inset-0 bg-[#092C47]/68" aria-hidden="true"></div>

	<Card.Content class="relative z-10 flex size-full flex-col justify-between p-5 sm:p-7 lg:p-8">
		<div>
			<p class="text-[9px] font-bold uppercase tracking-[.16em] text-white/75">{data.eyebrow}</p>

			<h3
				class="mt-2 max-w-[15ch] text-[clamp(1.45rem,5.5vw,2.5rem)] font-semibold leading-[.98]
					tracking-[-.045em] text-white"
			>
				{data.title}
			</h3>

			<p class="mt-3 max-w-[36ch] text-[11px] leading-[1.55] text-white/78 sm:text-xs">
				{data.description}
			</p>
		</div>

		<Button
			href={data.target.href}
			size="icon"
			variant="outline"
			class="size-11 rounded-full border-white/55 bg-white/10 text-white shadow-none backdrop-blur-sm
				hover:bg-white hover:text-[#123F69] focus-visible:ring-2 focus-visible:ring-white/80"
			aria-label={`Buka ${data.title}`}
		>
			<ArrowRight size={16} aria-hidden="true" />
		</Button>
	</Card.Content>
</Card.Root>