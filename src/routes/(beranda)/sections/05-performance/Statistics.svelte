<script lang="ts">
	import {
		Activity,
		ArrowRight,
		BarChart3,
		FileCheck2,
		RadioTower,
		TriangleAlert
	} from '@lucide/svelte';

	const statistics = [
		{
			value: '—',
			label: 'Kegiatan Monitoring',
			icon: RadioTower
		},
		{
			value: '—',
			label: 'Pengukuran & Validasi',
			icon: BarChart3
		},
		{
			value: '—',
			label: 'Penanganan Gangguan',
			icon: TriangleAlert
		},
		{
			value: '—',
			label: 'Layanan Publik',
			icon: FileCheck2
		}
	] as const;
</script>

<div class="space-y-5 sm:space-y-6 lg:space-y-7">
	<!-- =====================================================
		INTRO + KPI
	===================================================== -->
	<div class="grid items-end gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
		<!-- Editorial intro -->
		<div>
			<p
				class="text-[9px] font-bold tracking-[0.16em] text-[#174F82] uppercase sm:text-[10px]"
			>
				Data & Kinerja
			</p>

			<h2
				id="statistics-title"
				class="mt-2.5 max-w-[420px] text-[clamp(2.35rem,4.4vw,4.2rem)] leading-[0.91] font-bold tracking-[-0.065em] text-[#102F46]"
			>
				Transparan
				<span class="block text-[#1761A0]">untuk Publik.</span>
			</h2>

			<p
				class="mt-4 max-w-[340px] text-[11px] leading-[1.6] text-[#526775] sm:text-[12px]"
			>
				Data kegiatan, pengukuran, gangguan, dan layanan disajikan
				secara terbuka untuk masyarakat.
			</p>

			<a
				href="/informasi-publik"
				class="group mt-4 inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#B5C9D6] bg-white px-3.5 text-[10px] font-semibold text-[#174F82] shadow-[0_2px_8px_rgba(16,47,70,.03)] transition duration-200 hover:border-[#174F82] hover:bg-[#174F82] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174F82]/20"
			>
				<span>Lihat Semua Data</span>

				<ArrowRight
					size={13}
					strokeWidth={1.8}
					class="transition-transform duration-200 group-hover:translate-x-0.5"
				/>
			</a>
		</div>

		<!-- KPI grid -->
		<div class="grid grid-cols-2 gap-2 sm:gap-3">
			{#each statistics as stat}
				{@const Icon = stat.icon}

				<div
					class="group relative min-h-[92px] overflow-hidden rounded-[14px] bg-white p-3.5 shadow-[0_4px_18px_rgba(16,47,70,.045)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,47,70,.07)] sm:min-h-[105px] sm:p-4"
				>
					<div class="flex items-start justify-between gap-2">
						<span
							class="grid size-7 place-items-center rounded-lg bg-[#EDF5FA] text-[#1761A0]"
						>
							<Icon size={14} strokeWidth={1.8} />
						</span>

						<span
							class="text-[8px] font-semibold tracking-[0.08em] text-[#526775] uppercase"
						>
							Data
						</span>
					</div>

					<div class="mt-3">
						<p
							class="text-[25px] leading-none font-bold tracking-[-0.055em] text-[#123F69] sm:text-[30px]"
						>
							{stat.value}
						</p>

						<p
							class="mt-1.5 text-[8px] leading-3 font-semibold text-[#526775] sm:text-[9px]"
						>
							{stat.label}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>

	<!-- =====================================================
		ANALYTICS
	===================================================== -->
	<div class="grid gap-2.5 sm:gap-3 lg:grid-cols-[1.55fr_0.85fr]">
		<!-- Monitoring chart -->
		<div
			class="overflow-hidden rounded-[16px] bg-white p-4 shadow-[0_4px_18px_rgba(16,47,70,.045)] sm:p-5"
		>
			<div class="flex items-start justify-between gap-4">
				<div>
					<div class="flex items-center gap-2">
						<span class="size-1.5 rounded-full bg-[#0874D1]"></span>

						<p
							class="text-[8px] font-bold tracking-[0.13em] text-[#174F82] uppercase"
						>
							Aktivitas Monitoring
						</p>
					</div>

					<p
						class="mt-1 text-[13px] font-bold tracking-[-0.02em] text-[#102F46] sm:text-[15px]"
					>
						Tren aktivitas sepanjang tahun
					</p>
				</div>

				<button
					type="button"
					class="shrink-0 rounded-md bg-[#F3F7FA] px-2.5 py-1.5 text-[8px] font-semibold text-[#536C7E] transition hover:bg-[#EAF2F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0874D1]/20"
				>
					2026
				</button>
			</div>

			<!-- Chart placeholder -->
			<div class="relative mt-4 h-[145px] overflow-hidden sm:h-[165px]">
				<!-- subtle baseline -->
				<div class="absolute inset-x-0 bottom-6 h-px bg-[#E8EFF3]"></div>

				<!-- SVG visual placeholder -->
				<svg
					viewBox="0 0 700 180"
					class="absolute inset-x-0 top-0 h-full w-full"
					preserveAspectRatio="none"
					aria-hidden="true"
				>
					<defs>
						<linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
							<stop offset="0%" stop-color="#0874D1" stop-opacity="0.18" />
							<stop offset="100%" stop-color="#0874D1" stop-opacity="0" />
						</linearGradient>
					</defs>

					<path
						d="M0 128
						C35 112 42 132 72 108
						S110 118 140 88
						S180 116 210 76
						S250 104 280 70
						S320 98 350 82
						S390 110 420 62
						S460 92 490 70
						S530 105 560 58
						S610 90 640 52
						S675 70 700 38
						L700 180
						L0 180 Z"
						fill="url(#areaFill)"
					/>

					<path
						d="M0 128
						C35 112 42 132 72 108
						S110 118 140 88
						S180 116 210 76
						S250 104 280 70
						S320 98 350 82
						S390 110 420 62
						S460 92 490 70
						S530 105 560 58
						S610 90 640 52
						S675 70 700 38"
						fill="none"
						stroke="#0874D1"
						stroke-linecap="round"
						stroke-width="3"
					/>
				</svg>

				<div
					class="absolute inset-x-0 bottom-0 grid grid-cols-6 text-[7px] font-medium text-[#94A3AC] sm:grid-cols-12"
				>
					<span>Jan</span>
					<span>Feb</span>
					<span>Mar</span>
					<span>Apr</span>
					<span>May</span>
					<span>Jun</span>
					<span class="hidden sm:block">Jul</span>
					<span class="hidden sm:block">Aug</span>
					<span class="hidden sm:block">Sep</span>
					<span class="hidden sm:block">Okt</span>
					<span class="hidden sm:block">Nov</span>
					<span class="hidden sm:block">Des</span>
				</div>

				<div
					class="absolute inset-0 grid place-items-center pointer-events-none"
				>
					<span
						class="rounded-full bg-white/85 px-2.5 py-1 text-[7px] font-semibold tracking-[0.08em] text-[#526775] uppercase backdrop-blur-sm"
					>
						Data chart
					</span>
				</div>
			</div>
		</div>

		<!-- Service distribution -->
		<div
			class="rounded-[16px] bg-white p-4 shadow-[0_4px_18px_rgba(16,47,70,.045)] sm:p-5"
		>
			<div class="flex items-start justify-between gap-3">
				<div>
					<p
						class="text-[8px] font-bold tracking-[0.13em] text-[#174F82] uppercase"
					>
						Jenis Layanan
					</p>

					<p
						class="mt-1 text-[13px] font-bold tracking-[-0.02em] text-[#102F46] sm:text-[15px]"
					>
						Distribusi layanan
					</p>
				</div>

				<button
					type="button"
					class="shrink-0 rounded-md bg-[#F3F7FA] px-2.5 py-1.5 text-[8px] font-semibold text-[#536C7E] transition hover:bg-[#EAF2F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0874D1]/20"
				>
					2026
				</button>
			</div>

			<div class="mt-4 flex items-center gap-4 sm:gap-5">
				<!-- Donut placeholder -->
				<div
					class="relative size-[104px] shrink-0 rounded-full"
					style="background: conic-gradient(#0874D1 0 40%, #1761A0 40% 68%, #67C6D2 68% 86%, #C7942F 86% 100%);"
					aria-hidden="true"
				>
					<div
						class="absolute inset-[22px] grid place-items-center rounded-full bg-white"
					>
						<div class="text-center">
							<p class="text-[17px] leading-none font-bold text-[#123F69]">
								—
							</p>

							<p
								class="mt-1 text-[6px] font-bold tracking-[0.08em] text-[#526775] uppercase"
							>
								Total
							</p>
						</div>
					</div>
				</div>

				<div class="min-w-0 space-y-2">
					<div class="flex items-center gap-2">
						<span class="size-1.5 rounded-full bg-[#0874D1]"></span>
						<span class="text-[8px] font-medium text-[#627783]">
							Pengukuran
						</span>
					</div>

					<div class="flex items-center gap-2">
						<span class="size-1.5 rounded-full bg-[#1761A0]"></span>
						<span class="text-[8px] font-medium text-[#627783]">
							Monitoring
						</span>
					</div>

					<div class="flex items-center gap-2">
						<span class="size-1.5 rounded-full bg-[#67C6D2]"></span>
						<span class="text-[8px] font-medium text-[#627783]">
							Penanganan Gangguan
						</span>
					</div>

					<div class="flex items-center gap-2">
						<span class="size-1.5 rounded-full bg-[#C7942F]"></span>
						<span class="text-[8px] font-medium text-[#627783]">
							Layanan Lainnya
						</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>