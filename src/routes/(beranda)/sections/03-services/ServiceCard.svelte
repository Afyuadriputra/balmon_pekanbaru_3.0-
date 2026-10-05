<script lang="ts">
	import { ArrowRight, FileText, MessageCircle, Radio } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { ServicesData } from '../../data/03-services';
	import ServiceMedia from './ServiceMedia.svelte';

	type Service = ServicesData['services']['items'][number];

	let { service }: { service: Service } = $props();

	const icons = {
		'file-text': FileText,
		'message-circle': MessageCircle,
		radio: Radio
	} as const;

	const Icon = $derived(icons[service.icon]);
</script>

<Card.Root class="group h-full gap-0 overflow-hidden rounded-[20px] border-[#E2EAF0] bg-white py-0 shadow-none lg:rounded-[22px]">
	<div class="h-[145px] sm:h-[155px] xl:h-[170px]">
		<ServiceMedia image={service.image} ratio={service.ratio} label={service.label} />
	</div>

	<Card.Content class="grid min-h-[82px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-3 sm:p-4">
		<span class="grid size-10 place-items-center rounded-[12px] bg-[#EEF5F9] text-[#174F82]">
			<Icon size={17} strokeWidth={1.7} />
		</span>

		<div class="min-w-0">
			<h3 class="text-[11px] leading-[1.2] font-semibold tracking-[-.02em] text-[#102F46] sm:text-[13px]">
				{service.label}
			</h3>
			<p class="mt-1 line-clamp-1 text-[9px] leading-[1.4] text-[#687D8A] sm:text-[10px]">
				{service.description}
			</p>
		</div>

		<Button href={service.target.href} size="icon" variant="ghost"
			class="size-9 rounded-full bg-[#F7F9FA] text-[#526775] shadow-none hover:bg-[#123F69] hover:text-white"
			aria-label={`Buka ${service.label}`}>
			<ArrowRight size={14} />
		</Button>
	</Card.Content>
</Card.Root>