<script lang="ts">
	import { ArrowRight, ArrowUpRight, Play } from '@lucide/svelte';

	const news = [
		{
			date: '12 Nov 2026',
			title: 'Pengukuran Frekuensi Radio di Kota Dumai',
			ratio: '16 : 6',
			href: '/publikasi/berita'
		},
		{
			date: '5 Nov 2026',
			title: 'Sosialisasi Penggunaan Spektrum di Pelalawan',
			ratio: '16 : 6',
			href: '/publikasi/berita'
		},
		{
			date: '20 Okt 2026',
			title: 'Balmon Pekanbaru Dukung Event Nasional di Riau',
			ratio: '16 : 6',
			href: '/publikasi/berita'
		}
	] as const;
</script>

<div class="min-w-0">
	<!-- =====================================================
		HERO VIDEO
	===================================================== -->
	<a
		href="/publikasi/video"
		class="group relative block aspect-[16/7] overflow-hidden rounded-[15px] bg-[#DCE8EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1761A0]/30 focus-visible:ring-offset-2 sm:aspect-[16/4]"
		aria-label="Lihat video profil Balmon Pekanbaru"
	>
		<!-- IMAGE / VIDEO PLACEHOLDER -->
		<div
			class="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#DCE9F0] via-[#EAF2F6] to-[#CBDDE7]"
		>
			<div class="text-center">
				<p
					class="text-[8px] font-bold tracking-[0.14em] text-[#617B8A] uppercase"
				>
					Video Placeholder
				</p>

				<p class="mt-1 text-[9px] text-[#8A9CA6]">
					Rasio 16 : 4
				</p>
			</div>
		</div>

		<!-- Soft image scrim -->
		<div
			class="absolute inset-0 bg-gradient-to-r from-[#082E4B]/75 via-[#082E4B]/20 to-transparent"
		></div>

		<!-- Video content -->
		<div
			class="absolute inset-0 flex items-center justify-between gap-4 px-4 sm:px-6"
		>
			<div class="min-w-0">
				<p
					class="text-[8px] font-bold tracking-[0.12em] text-white/60 uppercase"
				>
					Video Profil
				</p>

				<h3
					class="mt-1 max-w-[250px] text-[15px] leading-[1.05] font-bold tracking-[-0.025em] text-white sm:max-w-[340px] sm:text-[19px]"
				>
					Bersama menjaga spektrum untuk Indonesia.
				</h3>
			</div>

			<!-- Play -->
			<span
				class="grid size-10 shrink-0 place-items-center rounded-full bg-[#0874D1] text-white shadow-[0_6px_20px_rgba(0,0,0,.15)] transition duration-200 group-hover:scale-105 group-hover:bg-[#1761A0] sm:size-11"
			>
				<Play
					size={16}
					strokeWidth={2}
					fill="currentColor"
					class="ml-0.5"
				/>
			</span>
		</div>
	</a>

	<!-- =====================================================
		NEWS HEADER
	===================================================== -->
	<div class="mt-4 flex items-end justify-between gap-4 sm:mt-5">
		<div>
			<p
				class="text-[8px] font-bold tracking-[0.14em] text-[#174F82] uppercase"
			>
				Informasi Terbaru
			</p>

			<h3
				class="mt-1 text-[15px] leading-none font-bold tracking-[-0.03em] text-[#102F46] sm:text-[17px]"
			>
				Berita Terkini
			</h3>
		</div>

		<a
			href="/publikasi/berita"
			class="group inline-flex shrink-0 items-center gap-1 text-[9px] font-semibold text-[#1761A0] transition-colors hover:text-[#0B3154] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1761A0]/20"
		>
			<span>Lihat Semua Berita</span>

			<ArrowRight
				size={12}
				strokeWidth={1.8}
				class="transition-transform duration-150 group-hover:translate-x-0.5"
			/>
		</a>
	</div>

	<!-- =====================================================
		NEWS CARDS
	===================================================== -->

	<!--
		Mobile:
		horizontal scrolling cards agar section tidak terlalu panjang.

		Desktop:
		3-column editorial grid.
	-->
	<div
		class="mt-2.5 flex gap-2.5 overflow-x-auto pb-1 snap-x snap-mandatory scrollbar-none sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0"
	>
		{#each news as item}
			<a
				href={item.href}
				class="group block w-[76vw] shrink-0 snap-start overflow-hidden rounded-[12px] border border-[#E3EBF0] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#D2E1E9] hover:shadow-[0_8px_22px_rgba(16,47,70,.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1761A0]/25 focus-visible:ring-offset-1 sm:w-auto"
			>
				<!-- Image -->
				<div
					class="relative aspect-[16/6] overflow-hidden bg-[#E7EFF4]"
				>
					<div
						class="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#EAF2F6] to-[#D7E5EC]"
					>
						<div class="text-center">
							<p
								class="text-[7px] font-bold tracking-[0.12em] text-[#7D929E] uppercase"
							>
								Image Placeholder
							</p>

							<p class="mt-0.5 text-[8px] text-[#9BAAB3]">
								{item.ratio}
							</p>
						</div>
					</div>

					<!-- Hover overlay -->
					<div
						class="absolute inset-0 bg-[#0B3154]/0 transition-colors duration-200 group-hover:bg-[#0B3154]/[.08]"
					></div>

					<!-- Arrow -->
					<span
						class="absolute right-2.5 bottom-2.5 grid size-6 place-items-center rounded-full bg-white/95 text-[#1761A0] opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100 group-hover:-translate-y-0.5"
					>
						<ArrowUpRight size={12} strokeWidth={1.8} />
					</span>
				</div>

				<!-- Content -->
				<div class="p-3">
					<p
						class="text-[7px] font-semibold tracking-[0.05em] text-[#526775] uppercase"
					>
						{item.date}
					</p>

					<h4
						class="mt-1.5 line-clamp-2 text-[10px] leading-[1.3] font-bold tracking-[-0.01em] text-[#243F51] transition-colors group-hover:text-[#1761A0] sm:text-[10.5px]"
					>
						{item.title}
					</h4>
				</div>
			</a>
		{/each}
	</div>
</div>