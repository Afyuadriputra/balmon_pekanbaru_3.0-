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

<Card.Root
	class="group h-full gap-0 overflow-hidden rounded-[18px] border-[#E2EAF0] bg-white py-0 shadow-none
		transition-colors duration-200 hover:border-[#C8DBE6] sm:rounded-[20px] lg:rounded-[22px]"
>
	<div class="h-[96px] sm:h-[130px] lg:h-[155px] xl:h-[165px]">
		<ServiceMedia image={service.image} ratio={service.ratio} label={service.label} />
	</div>

	<Card.Content class="flex min-h-[118px] flex-col justify-between gap-3 p-3 sm:min-h-[104px] sm:p-4">
		<div class="flex items-start gap-2.5">
			<span
				class="grid size-9 shrink-0 place-items-center rounded-[11px] bg-[#EEF5F9] text-[#174F82]
					sm:size-10"
				aria-hidden="true"
			>
				<Icon size={16} strokeWidth={1.7} />
			</span>

			<div class="min-w-0">
				<h3 class="text-[11px] font-semibold leading-[1.2] tracking-[-.02em] text-[#102F46] sm:text-[13px]">
					{service.label}
				</h3>

				<p class="mt-1 line-clamp-2 text-[9px] leading-[1.4] text-[#687D8A] sm:text-[10px]">
					{service.description}
				</p>
			</div>
		</div>

		<Button
			href={service.target.href}
			size="icon"
			variant="ghost"
			class="ml-auto size-11 rounded-full bg-[#F3F7F9] text-[#526775] shadow-none
				hover:bg-[#123F69] hover:text-white"
			aria-label={`Buka ${service.label}`}
		>
			<ArrowRight size={14} aria-hidden="true" />
		</Button>
	</Card.Content>
</Card.Root>