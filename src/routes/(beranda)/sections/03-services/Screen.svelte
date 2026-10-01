<script lang="ts">
	import { ArrowRight, ArrowUpRight } from '@lucide/svelte';
	import type { ServicesData } from '../../data/03-services';
	import { reveal } from '$lib/actions/reveal';

	import sectionBackground from './asset/section3.webp';

	import Complaint from './Complaint.svelte';
	import ServiceCard from './ServiceCard.svelte';

	let { data }: { data: ServicesData } = $props();
</script>

<section
	id="services"
	class="relative overflow-hidden bg-[#F8FBFD] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 xl:px-10"
	aria-labelledby="services-title"
>
	<!-- Background -->
	<div
		class="pointer-events-none absolute inset-0 overflow-hidden"
		aria-hidden="true"
	>
		<img
			src={sectionBackground}
			alt=""
			loading="eager"
			decoding="async"
			class="absolute top-0 right-0 h-[480px] w-full object-cover object-right-top sm:h-[580px] lg:h-full lg:w-full lg:object-right"
		/>

		<!-- Mobile smooth fade to prevent card background collision -->
		<div
			class="absolute inset-x-0 top-0 h-[480px] bg-gradient-to-b from-transparent via-transparent to-[#F8FBFD] sm:h-[580px] lg:hidden"
		></div>
	</div>

	<div
		class="
			relative mx-auto grid w-full max-w-[1720px]

			grid-cols-4
			auto-rows-[68px]
			gap-3

			lg:grid-cols-7
			lg:grid-rows-[repeat(12,64px)]
			lg:auto-rows-auto
			lg:gap-4

			xl:grid-rows-[repeat(12,72px)]
			xl:gap-5
		"
	>
		<!-- 1 Intro -->
		<div
			class="
				col-span-4 row-span-4 row-start-1

				lg:col-span-2
				lg:row-span-8
				lg:row-start-3
			"
		>
			<div
				use:reveal
				class="flex size-full flex-col justify-center lg:pr-8 xl:pr-12"
			>
				<div class="flex items-center gap-3">
					<span
						class="h-6 w-[2px] rounded-full bg-[#0874D1]"
						aria-hidden="true"
					></span>

					<p
						class="text-[9px] font-bold tracking-[0.28em] text-[#1761A0] uppercase"
					>
						Layanan Publik
					</p>
				</div>

				<h2
					id="services-title"
					class="mt-5 max-w-[430px] text-[clamp(2.55rem,4.2vw,4.8rem)] leading-[0.87] font-bold tracking-[-0.07em] text-[#102F46]"
				>
					<span class="block">
						{data.services.heading[0]}
					</span>

					<span class="block text-[#1761A0]">
						{data.services.heading[1]}
					</span>

					<span class="block">
						{data.services.heading[2]}
					</span>
				</h2>

				<p
					class="mt-5 max-w-[355px] text-[12px] leading-[1.7] text-[#607482] sm:text-[13px]"
				>
					{data.services.description}
				</p>

				<a
					href={data.services.action.target.href}
					target={data.services.action.target.type === 'external'
						? '_blank'
						: undefined}
					rel={data.services.action.target.type === 'external'
						? 'noopener noreferrer'
						: undefined}
					download={data.services.action.target.type === 'file' &&
					data.services.action.target.download
						? true
						: undefined}
					class="group mt-6 inline-flex min-h-11 w-fit items-center gap-4 rounded-full bg-[#0874D1] px-5 text-[10px] font-semibold text-white shadow-[0_10px_28px_rgba(8,116,209,.15)] transition duration-200 hover:-translate-y-px hover:bg-[#075FAF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0874D1]/30 focus-visible:ring-offset-2"
				>
					<span>{data.services.action.label}</span>

					<ArrowRight
						size={13}
						strokeWidth={1.8}
						class="transition-transform duration-200 group-hover:translate-x-0.5"
					/>
				</a>
			</div>
		</div>

		<!-- 2 Complaint -->
		<div
			class="
				col-span-4 row-span-3 row-start-5

				lg:col-span-3
				lg:row-span-2
				lg:col-start-4
				lg:row-start-3
			"
		>
			<Complaint data={data.complaint} />
		</div>

		<!-- 3 Measurement -->
		<div
			class="
				col-span-2 row-span-3
				col-start-1 row-start-8

				lg:col-span-2
				lg:row-span-2
				lg:col-start-3
				lg:row-start-5
			"
		>
			<a
				href={data.services.measurement.target.href}
				target={data.services.measurement.target.type === 'external'
					? '_blank'
					: undefined}
				rel={data.services.measurement.target.type === 'external'
					? 'noopener noreferrer'
					: undefined}
				download={data.services.measurement.target.type === 'file' &&
				data.services.measurement.target.download
					? true
					: undefined}
				class="group relative block size-full overflow-hidden rounded-[20px] bg-[#E6EFF4] shadow-[0_10px_32px_rgba(16,47,70,.07)] ring-1 ring-[#DCE7EE]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0874D1]/25 lg:rounded-[24px]"
			>
				<img
					src={data.services.measurement.image.source.src}
					alt={data.services.measurement.image.alt}
					loading="lazy"
					decoding="async"
					class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
				/>

				<div
					class="absolute inset-0 bg-gradient-to-t from-[#082D47]/80 via-[#082D47]/5 to-transparent"
				></div>

				<div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
					<div class="min-w-0">
						<p
							class="text-[8px] font-bold tracking-[0.17em] text-white/65 uppercase"
						>
							Layanan
						</p>

						<h3
							class="mt-1 text-[13px] leading-[1.05] font-bold tracking-[-0.025em] text-white xl:text-[16px]"
						>
							{data.services.measurement.title}
						</h3>
					</div>

					<span
						class="grid size-8 shrink-0 place-items-center rounded-full border border-white/35 bg-white/12 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-[#0874D1]"
						aria-hidden="true"
					>
						<ArrowUpRight size={14} strokeWidth={1.7} />
					</span>
				</div>
			</a>
		</div>

		<!-- 4 Service -->
		<div
			class="
				col-span-2 row-span-3
				col-start-3 row-start-8

				lg:col-span-2
				lg:row-span-2
				lg:col-start-6
				lg:row-start-5
			"
		>
			<ServiceCard
				service={data.services.items[0]}
				number="03"
			/>
		</div>

		<!-- 5 Service -->
		<div
			class="
				col-span-4 row-span-3
				col-start-1 row-start-11

				lg:col-span-5
				lg:row-span-2
				lg:col-start-3
				lg:row-start-7
			"
		>
			<ServiceCard
				service={data.services.items[1]}
				number="04"
				wide
			/>
		</div>

		<!-- 7 Service -->
		<div
			class="
				col-span-4 row-span-3
				col-start-1 row-start-14

				lg:col-span-3
				lg:row-span-2
				lg:col-start-4
				lg:row-start-9
			"
		>
			<ServiceCard
				service={data.services.items[2]}
				number="05"
				wide
			/>
		</div>
	</div>
</section>