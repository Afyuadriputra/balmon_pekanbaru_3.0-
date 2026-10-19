<script lang="ts">
	import { onMount } from 'svelte';
	import { pageTransitionController } from '$lib/motion/page-transition';

	let curtainEl: HTMLDivElement;
	let crestInEl: HTMLDivElement;
	let crestOutEl: HTMLDivElement;
	let svgEl: SVGSVGElement;
	let mainWaveEl: SVGPathElement;
	let echoGlowEl: SVGPathElement;
	let tracerGlowEl: SVGCircleElement;
	let tracerCoreEl: SVGCircleElement;

	const balmonPath =
		'M 40,160 Q 70,160 90,160 Q 105,90 120,160 Q 135,230 150,160 L 180,160 L 180,80 C 235,75 250,120 220,150 C 255,160 260,225 190,235 L 180,235 C 190,235 220,235 240,215 C 265,190 280,160 300,160 C 330,160 340,140 370,140 C 330,140 320,230 365,230 C 385,230 395,210 395,185 L 395,235 C 405,235 425,180 435,75 L 435,225 C 435,240 450,240 465,220 L 485,160 L 485,235 C 485,190 515,145 540,150 L 540,235 C 540,190 575,145 600,150 L 600,235 C 615,235 635,200 650,175 C 640,150 675,140 700,150 C 725,160 725,225 685,230 C 655,230 650,185 685,160 C 705,145 725,160 740,190 L 760,160 L 760,235 C 760,185 795,145 825,150 L 825,235 C 845,235 860,160 880,160 Q 900,90 920,160 Q 940,230 960,160 L 1000,160';

	onMount(() => {
		pageTransitionController.init({
			curtain: curtainEl,
			crestIn: crestInEl,
			crestOut: crestOutEl,
			svg: svgEl,
			mainWave: mainWaveEl,
			echoGlow: echoGlowEl,
			tracerGlow: tracerGlowEl,
			tracerCore: tracerCoreEl
		});

		return () => {
			pageTransitionController.destroy();
		};
	});
</script>

<!-- Global Page Transition Overlay (WCAG: aria-hidden decorative curtain) -->
<div
	bind:this={curtainEl}
	id="transition-curtain"
	aria-hidden="true"
	role="presentation"
	tabindex="-1"
	class="curtain-backdrop curtain-dark gpu-accelerated pointer-events-none fixed inset-0 z-[120] flex items-center justify-center opacity-0 invisible"
>
	<!-- Bilah Ujung Tirai Masuk (Sweep In) -->
	<div
		bind:this={crestInEl}
		id="crest-in"
		class="pointer-events-none absolute top-0 bottom-0 left-0 w-[4px] opacity-0 shadow-[0_0_24px_rgba(0,119,200,0.9)] will-change-transform"
	>
		<div class="h-full w-full bg-gradient-to-b from-[#0077c8] via-[#d92525] to-[#f5a623]"></div>
	</div>

	<!-- Bilah Ujung Tirai Keluar (Sweep Out / Run-After) -->
	<div
		bind:this={crestOutEl}
		id="crest-out"
		class="pointer-events-none absolute top-0 bottom-0 left-0 w-[4px] opacity-0 shadow-[0_0_24px_rgba(245,166,35,0.9)] will-change-transform"
	>
		<div class="h-full w-full bg-gradient-to-b from-[#f5a623] via-[#d92525] to-[#0077c8]"></div>
	</div>

	<!-- Kontainer Tulisan Gelombang "Balmon" -->
	<div class="relative z-10 flex w-full max-w-4xl items-center justify-center px-6 sm:px-8">
		<svg
			bind:this={svgEl}
			id="balmon-svg"
			viewBox="0 0 1040 320"
			class="gpu-accelerated h-auto w-full overflow-visible"
			preserveAspectRatio="xMidYMid meet"
		>
			<defs>
				<!-- Gradien Spektral Balmon (Biru -> Merah -> Emas) -->
				<linearGradient id="balmonSpectralGrad" x1="0%" y1="0%" x2="100%" y2="0%">
					<stop offset="0%" stop-color="#0077c8" />
					<stop offset="35%" stop-color="#0077c8" />
					<stop offset="52%" stop-color="#d92525" />
					<stop offset="70%" stop-color="#f5a623" />
					<stop offset="100%" stop-color="#f5a623" />
				</linearGradient>
			</defs>

			<!-- Jalur Panduan Kontur Samar -->
			<path
				id="balmon-track"
				class="balmon-wave-path"
				fill="none"
				stroke="rgba(255, 255, 255, 0.12)"
				stroke-width="6"
				d={balmonPath}
			/>

			<!-- Lapisan Pendaran Spektral Ringan -->
			<path
				bind:this={echoGlowEl}
				id="echo-glow"
				class="balmon-wave-path opacity-0"
				fill="none"
				stroke="url(#balmonSpectralGrad)"
				stroke-width="14"
				opacity="0.3"
				d={balmonPath}
			/>

			<!-- Jalur Garis Inti Berwarna "Balmon" -->
			<path
				bind:this={mainWaveEl}
				id="balmon-main-wave"
				class="balmon-wave-path"
				fill="none"
				stroke="url(#balmonSpectralGrad)"
				stroke-width="7"
				d={balmonPath}
			/>

			<!-- Titik Pijar Penunjuk Aliran (Tracer Masuk & Keluar) -->
			<circle bind:this={tracerGlowEl} id="tracer-glow" r="13" fill="#0077c8" opacity="0" />
			<circle bind:this={tracerCoreEl} id="tracer-core" r="4.5" fill="#ffffff" opacity="0" />
		</svg>
	</div>
</div>

<style>
	.balmon-wave-path {
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.gpu-accelerated {
		transform: translateZ(0);
		backface-visibility: hidden;
		perspective: 1000px;
	}

	.curtain-backdrop {
		contain: paint;
		backdrop-filter: blur(12px) saturate(140%);
		-webkit-backdrop-filter: blur(12px) saturate(140%);
		will-change: clip-path;
	}

	.curtain-dark {
		background: rgba(2, 6, 23, 0.88);
	}
</style>

