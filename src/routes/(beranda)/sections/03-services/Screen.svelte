<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { ServicesData } from '../../data/03-services';
	import { reveal } from '$lib/actions/reveal';

	import Complaint from './Complaint.svelte';
	import Measurement from './Measurement.svelte';
	import Services from './Services.svelte';

	let { data }: { data: ServicesData } = $props();
</script>

<section id="services" aria-labelledby="services-title"
	class="bg-[#F8FBFD] px-4 py-12 sm:px-6 lg:px-8 lg:py-16 xl:px-10">
	<div class="mx-auto max-w-[1680px] space-y-4 lg:space-y-5">

		<!-- Golden split -->
		<div class="grid gap-4 lg:grid-cols-[minmax(0,.618fr)_minmax(0,1fr)] lg:items-stretch lg:gap-5">
			<div use:reveal class="flex min-h-[280px] flex-col justify-center py-4 lg:min-h-[320px] lg:pr-10 xl:pr-14">
				<p class="text-[8px] font-bold tracking-[.2em] text-[#8798A3] uppercase">
					Layanan
				</p>

				<h2 id="services-title"
					class="mt-4 max-w-[430px] text-[clamp(2.8rem,4.3vw,5rem)] leading-[.9] font-semibold tracking-[-.065em] text-[#111827]">
					<span class="block">{data.services.heading.first}</span>
					<span class="block">{data.services.heading.second}</span>
					<span class="block text-[#425466]">{data.services.heading.prefix} <span class="text-[#0874D1]">{data.services.heading.accent}</span></span>
				</h2>

				<p class="mt-5 max-w-[350px] text-[11px] leading-[1.6] text-[#687D8A] sm:text-[12px]">
					{data.services.description}
				</p>

				<Button href={data.services.action.target.href}
					class="mt-5 h-10 w-fit rounded-full bg-[#101D27] px-4 text-[10px] font-semibold text-white shadow-none hover:bg-[#123F69]">
					{data.services.action.label}
					<ArrowRight size={13} />
				</Button>
			</div>

			<Measurement data={data.services.measurement} />
		</div>

		<!-- 3 services -->
		<Services data={data.services.items} />

		<!-- Priority -->
		<Complaint data={data.complaint} />
	</div>
</section>