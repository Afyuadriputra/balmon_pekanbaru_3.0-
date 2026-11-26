<script lang="ts">
	import { ArrowRight, ShieldCheck, Star, Zap } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { reveal } from '$lib/actions/reveal';
	import type { ServicesData } from '../../data/03-services';
	import Measurement from './Measurement.svelte';
	import ServiceCard from './ServiceCard.svelte';
	import Complaint from './Complaint.svelte';

	let { data }: { data: ServicesData } = $props();

	const metrics = $derived([
		{ icon: Star, label: 'Kepuasan Masyarakat', value: data.services.statsHighlight.ikmScore },
		{
			icon: ShieldCheck,
			label: 'Integritas Pelayanan',
			value: data.services.statsHighlight.integrityScore
		},
		{ icon: Zap, label: 'Respons Gangguan', value: data.services.statsHighlight.slaResponse }
	]);
</script>

<section
	id="services"
	aria-labelledby="services-title"
	class="overflow-hidden bg-[#F8FBFD] px-4 py-10 [contain-intrinsic-size:1000px] [content-visibility:auto] sm:px-6 sm:py-14 lg:px-8 lg:py-20"
>
	<div class="mx-auto max-w-[1280px]">
		<!-- Intro & Featured: Golden Ratio -->
		<div
			class="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:items-stretch lg:gap-6"
		>
			<div use:reveal class="flex min-w-0 flex-col justify-center lg:pr-5">
				<p class="flex items-center gap-2 text-[0.6875rem] font-semibold text-[#006FB4]">
					<span class="h-3 w-1 rounded-full bg-[#006FB4]" aria-hidden="true"></span>
					Layanan Balmon Pekanbaru
				</p>

				<h2
					id="services-title"
					class="mt-4 max-w-[12ch] text-[clamp(2.35rem,8.8vw,4.4rem)] leading-[.99] font-bold tracking-[-.055em] text-[#102F46]"
				>
					<span class="block">{data.services.heading.first} {data.services.heading.second}</span>
					<span class="block"
						>{data.services.heading.prefix}
						<span class="text-[#006FB4]">{data.services.heading.accent}</span></span
					>
				</h2>

				<p
					class="mt-4 max-w-[53ch] text-[0.8125rem] leading-[1.7] text-[#526977] sm:text-[0.9375rem]"
				>
					{data.services.description}
				</p>

				<div class="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
					{#each metrics as metric (metric.label)}
						{@const Icon = metric.icon}
						<div class="min-w-0 rounded-xl border border-[#DCE7EE] bg-white p-2.5 sm:p-3.5">
							<Icon size={19} strokeWidth={1.8} class="mb-2 text-[#006FB4]" aria-hidden="true" />
							<p class="text-[0.6875rem] leading-snug font-bold text-[#006FB4] sm:text-[0.8125rem]">
								{metric.value}
							</p>
							<p class="mt-1 text-[0.5625rem] leading-snug text-[#607482] sm:text-[0.6875rem]">
								{metric.label}
							</p>
						</div>
					{/each}
				</div>

				<Button
					href={data.services.action.target.href}
					class="mt-4 min-h-11 w-full rounded-lg bg-[#006FB4] px-5 text-xs font-semibold text-white shadow-none hover:bg-[#00588F] sm:w-fit sm:text-sm"
				>
					{data.services.action.label}
					<ArrowRight size={16} aria-hidden="true" />
				</Button>
			</div>

			<Measurement data={data.services.measurement} />
		</div>

		<!-- Service Cards -->
		<div class="mt-4 grid min-w-0 gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
			{#each data.services.items as service (service.label)}
				<ServiceCard {service} />
			{/each}
		</div>

		<!-- Priority Complaint -->
		<div class="mt-4 sm:mt-5"><Complaint data={data.complaint} /></div>

		<!-- Official Source -->
		<div class="mt-4 flex items-start gap-3 border-t border-[#DCE7EE] pt-4 text-[#526977]">
			<span
				class="grid size-9 shrink-0 place-items-center rounded-lg bg-[#EAF3FA] text-[#006FB4]"
				aria-hidden="true"
			>
				<ShieldCheck size={17} strokeWidth={1.7} />
			</span>
			<div class="min-w-0 text-[0.6875rem] leading-relaxed">
				<p>
					Sumber data:
					<a
						href={data.dataSource.url}
						class="font-semibold text-[#174F82] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
					>
						{data.dataSource.documentName}
					</a>
				</p>
				<p>{data.dataSource.publisher} · {data.dataSource.year}</p>
			</div>
		</div>
	</div>
</section>
