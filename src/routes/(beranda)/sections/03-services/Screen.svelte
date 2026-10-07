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

<section
	id="services"
	aria-labelledby="services-title"
	class="bg-[#F8FBFD] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16 xl:px-10"
>
	<div class="mx-auto max-w-[1680px]">

		<!-- INTRO + FEATURED -->
		<div class="grid gap-4 lg:grid-cols-[5fr_8fr] lg:items-stretch lg:gap-5">
			<div
				use:reveal
				class="flex flex-col justify-center py-2 sm:py-4 lg:min-h-[320px] lg:pr-10 xl:pr-14"
			>
				<p class="text-[9px] font-bold uppercase tracking-[.18em] text-[#8798A3]">Layanan</p>

				<h2
					id="services-title"
					class="mt-3 max-w-[430px] text-[clamp(2.35rem,11vw,5rem)] font-semibold leading-[.9]
						tracking-[-.06em] text-[#111827]"
				>
					<span class="block">{data.services.heading.first}</span>
					<span class="block">{data.services.heading.second}</span>
					<span class="block text-[#425466]">
						{data.services.heading.prefix}
						<span class="text-[#0874D1]">{data.services.heading.accent}</span>
					</span>
				</h2>

				<div class="mt-4 flex items-end justify-between gap-4 sm:block">
					<p class="max-w-[36ch] text-[11px] leading-[1.55] text-[#687D8A] sm:text-xs">
						{data.services.description}
					</p>

					<Button
						href={data.services.action.target.href}
						class="min-h-11 shrink-0 rounded-full bg-[#101D27] px-4 text-[10px] font-semibold
							text-white shadow-none hover:bg-[#123F69] sm:mt-5"
					>
						<span class="hidden sm:inline">{data.services.action.label}</span>
						<span class="sm:hidden">Semua</span>
						<ArrowRight size={14} aria-hidden="true" />
					</Button>
				</div>
			</div>

			<Measurement data={data.services.measurement} />
		</div>

		<!-- SERVICE GRID -->
		<div class="mt-4 lg:mt-5">
			<Services data={data.services.items} />
		</div>

		<!-- PRIORITY SERVICE -->
		<div class="mt-4 lg:mt-5">
			<Complaint data={data.complaint} />
		</div>
	</div>
</section>