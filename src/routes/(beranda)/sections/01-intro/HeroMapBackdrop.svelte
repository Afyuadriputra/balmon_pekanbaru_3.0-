<script lang="ts">
	import sumatraMapUrl from '$lib/assets/hero/sumatra-riau-hero.svg';

	// Perkiraan awal posisi Kota Pekanbaru pada pratinjau sumatra_riau.jpg (sesuaikan 1-3% setelah render)
	const HQ = { left: 46.5, top: 41.5 };
</script>

<div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden bg-[#041B35]">
	<!-- 01. Kanvas navy seamless (menyatu ke Slide 2 --color-hero-bg #052f5a) -->
	<div class="absolute inset-0 bg-[radial-gradient(ellipse_66%_80%_at_72%_46%,#083B6D_0%,#052F5A_48%,#041B35_100%)]"></div>

	<!-- 02. Grid koordinat CSS (masked) -->
	<div class="hm-grid absolute inset-0"></div>

	<!-- 03. Peta 1 Sumatra + fokus Riau cyan (ganti aspect-[6/5] sesuai output viewBox terminal) -->
	<div
		class="hm-map-wrap absolute top-[43%] left-1/2 aspect-[6/5] w-[min(94vw,440px)] -translate-x-1/2 -translate-y-1/2 opacity-48 transition-opacity duration-300 sm:w-[min(80vw,540px)] lg:top-[48%] lg:right-[2%] lg:left-auto lg:w-[min(60vw,86svh)] lg:max-w-[820px] lg:translate-x-0 lg:opacity-100 xl:right-[3%]"
	>
		<img
			src={sumatraMapUrl} alt="" loading="eager" decoding="async"
			class="size-full object-contain drop-shadow-[0_0_20px_rgba(1,175,238,0.22)]"
		/>

		<!-- Cincin radar & beacon Pekanbaru (selalu bulat murni di semua viewport) -->
		<div style:left={`${HQ.left}%`} style:top={`${HQ.top}%`} class="pointer-events-none absolute aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2">
			<span class="absolute inset-0 rounded-full border border-[#58C7F4]/12"></span>
			<span class="absolute inset-[18%] rounded-full border border-[#58C7F4]/20"></span>
			<span class="absolute inset-[34%] rounded-full border border-dashed border-[#58C7F4]/30"></span>
			<span class="hm-pulse absolute top-1/2 left-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#58C7F4]"></span>
			<span class="absolute top-1/2 left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#C7942F]"></span>
			<span class="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_#58C7F4]"></span>
		</div>
	</div>

	<!-- 04. Gelombang spektrum RF margin bawah -->
	<svg viewBox="0 0 1440 200" preserveAspectRatio="none" focusable="false" class="absolute inset-x-0 bottom-0 h-[24%] w-full opacity-75 lg:opacity-100">
		<defs>
			<linearGradient id="hm-wave" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0%" stop-color="#01AFEE" stop-opacity="0" />
				<stop offset="52%" stop-color="#58C7F4" stop-opacity="0.3" />
				<stop offset="100%" stop-color="#01AFEE" stop-opacity="0.06" />
			</linearGradient>
		</defs>
		<g fill="none" stroke="url(#hm-wave)" stroke-linecap="round">
			<path d="M 0 112 C 320 150, 580 30, 930 78 S 1260 118, 1440 16" stroke-width="1.35" />
			<path d="M 0 148 C 360 174, 650 74, 1020 110 S 1300 146, 1440 56" stroke-width="0.9" opacity="0.58" />
		</g>
	</svg>

	<!-- 05. Scrim kiri (teks >= 4.5:1 tanpa mematikan ujung utara Sumatra) -->
	<div class="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(4,27,53,.92)_0%,rgba(4,27,53,.66)_32%,rgba(4,27,53,.14)_54%,rgba(4,27,53,0)_70%)] lg:block"></div>
	<div class="absolute inset-0 bg-[#041B35]/38 lg:hidden"></div>
</div>

<style>
	.hm-grid {
		background-image: linear-gradient(to right, rgba(88, 199, 244, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(88, 199, 244, 0.08) 1px, transparent 1px);
		background-size: 56px 56px;
		-webkit-mask-image: radial-gradient(ellipse 78% 60% at 50% 42%, #000 0%, transparent 100%);
		mask-image: radial-gradient(ellipse 78% 60% at 50% 42%, #000 0%, transparent 100%);
	}
	/* Leburkan tepi kiri peta agar Aceh/Sumut masuk halus di belakang teks */
	@media (min-width: 1024px) {
		.hm-grid {
			-webkit-mask-image: radial-gradient(ellipse 52% 68% at 72% 46%, #000 0%, transparent 100%);
			mask-image: radial-gradient(ellipse 52% 68% at 72% 46%, #000 0%, transparent 100%);
		}
		.hm-map-wrap {
			-webkit-mask-image: linear-gradient(to right, transparent 0%, #000 18%, #000 100%);
			mask-image: linear-gradient(to right, transparent 0%, #000 18%, #000 100%);
		}
	}
	.hm-pulse { animation: hm-ping 3.8s cubic-bezier(0.16, 1, 0.3, 1) infinite; }
	@keyframes hm-ping { 0% { transform: scale(0.6); opacity: 0.78; } 100% { transform: scale(2.8); opacity: 0; } }
	@media (prefers-reduced-motion: reduce) { .hm-pulse { animation: none; opacity: 0.35; } }
</style>