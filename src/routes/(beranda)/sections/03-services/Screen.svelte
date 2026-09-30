<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';

	import Complaint from './Complaint.svelte';
	import Services from './Services.svelte';
</script>

<section
	id="services"
	class="flex min-h-[100svh] items-center overflow-hidden bg-[#F8FBFD] px-4 py-5 sm:px-7 sm:py-8 lg:px-10 lg:py-12 [content-visibility:auto] [contain-intrinsic-size:100svh]"
	aria-labelledby="services-title"
>
	<div
		class="mx-auto grid w-full max-w-[1280px] items-center gap-4 sm:gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-8 xl:grid-cols-[0.7fr_1.3fr] xl:gap-10"
	>
		<!-- =====================================================
			INTRO
		===================================================== -->
		<div class="flex min-w-0 flex-col justify-center">
			<!-- Heading -->
			<h2
				id="services-title"
				class="max-w-[430px] text-[clamp(2rem,9vw,2.8rem)] leading-[0.91] font-bold tracking-[-0.065em] text-[#102F46] sm:text-[clamp(2.4rem,4.3vw,4.35rem)] lg:max-w-[430px]"
			>
				<span class="sm:block">Mudah,</span>
				<span class="sm:block text-[#1761A0]">Cepat,</span>
				<span class="sm:block">dan Transparan.</span>
			</h2>

			<!-- Description -->
			<p
				class="mt-3 max-w-[330px] text-[9px] leading-[1.5] text-[#526775] sm:mt-5 sm:text-[12px] sm:leading-[1.65]"
			>
				Layanan masyarakat dalam pengelolaan spektrum frekuensi radio.
			</p>

			<!-- CTA -->
			<a
				href="/layanan"
				class="group mt-3 inline-flex min-h-8 w-fit items-center gap-1.5 rounded-lg border border-[#AFC7D6] bg-white px-3 text-[8px] font-semibold text-[#174F82] shadow-[0_2px_8px_rgba(16,47,70,.03)] transition-all duration-200 hover:border-[#174F82] hover:bg-[#174F82] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174F82]/20 sm:mt-5 sm:min-h-9 sm:gap-2 sm:px-3.5 sm:text-[10px]"
			>
				<span>Lihat Semua Layanan</span>

				<ArrowRight
					size={11}
					strokeWidth={1.8}
					class="transition-transform duration-200 group-hover:translate-x-0.5 sm:size-[13px]"
				/>
			</a>
		</div>

		<!-- =====================================================
			BENTO
		===================================================== -->
		<div class="grid min-w-0 gap-1.5 sm:gap-3">
			<!-- TOP FEATURED SERVICES -->
			<div class="grid grid-cols-2 gap-1.5 sm:gap-3">
				<Complaint />

				<a
					href="/layanan/pengukuran"
					class="group relative block aspect-[5/2] overflow-hidden rounded-[12px] bg-[#E7EFF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755B5]/25 focus-visible:ring-offset-2 sm:rounded-[14px]"
				>
					<!-- IMAGE PLACEHOLDER -->
					<div
						class="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#F1F6F8] to-[#DDE8EE]"
					>
						<div class="text-center">
							<p
								class="text-[7px] font-bold tracking-[0.12em] text-[#526775] uppercase sm:text-[8px]"
							>
								Image Placeholder
							</p>

							<p class="mt-0.5 text-[8px] text-[#9AA9B2] sm:text-[9px]">
								5 : 2
							</p>
						</div>
					</div>

					<!-- Scrim -->
					<div
						class="absolute inset-0 bg-gradient-to-r from-white/85 via-white/20 to-transparent"
					></div>

					<!-- Content -->
					<div
						class="absolute inset-0 flex items-center justify-between gap-1 px-2 py-1.5 sm:gap-3 sm:p-4"
					>
						<div class="flex min-w-0 items-center gap-1.5 sm:gap-3">
							<div
								class="grid size-7 shrink-0 place-items-center rounded-full bg-[#0874D1] text-white shadow-sm sm:size-10"
							>
								<ArrowRight
									size={12}
									strokeWidth={1.8}
									class="-rotate-45 sm:size-[17px]"
								/>
							</div>

							<div class="min-w-0">
								<p
									class="hidden text-[8px] font-bold tracking-[0.12em] text-[#6D8290] uppercase sm:block"
								>
									Layanan
								</p>

								<h3
									class="truncate text-[8px] leading-tight font-bold text-[#12395B] sm:mt-1 sm:text-[14px]"
								>
									Permohonan Pengukuran
								</h3>
							</div>
						</div>

						<span
							class="hidden size-8 shrink-0 place-items-center rounded-full bg-white/90 text-[#0755B5] shadow-sm sm:grid"
						>
							<ArrowRight size={14} strokeWidth={1.8} />
						</span>
					</div>
				</a>
			</div>

			<!-- THREE COMPACT SERVICE CARDS -->
			<Services />
		</div>
	</div>
</section>