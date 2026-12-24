<script lang="ts">
	import { HERO_MAP_SIZE, type HeroMapData } from '../../data/01-intro-map';

	let { mapData = null }: { mapData?: HeroMapData | null } = $props();
	const bx = $derived(mapData?.beacon?.[0] ?? 226);
	const by = $derived(mapData?.beacon?.[1] ?? 337);
</script>

<div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden bg-[#041B35]">
	<!-- 01. Kanvas navy seamless (menyatu ke Slide 2 --color-hero-bg #052f5a) -->
	<div class="absolute inset-0 bg-[radial-gradient(ellipse_62%_78%_at_76%_44%,#083B6D_0%,#052F5A_48%,#041B35_100%)]"></div>

	<!-- 02. Grid koordinat CSS (masked) -->
	<div class="hm-grid absolute inset-0"></div>

	<!-- 03. Peta vektor Riau + radar + beacon Pekanbaru -->
	<svg
		viewBox={`0 0 ${HERO_MAP_SIZE} ${HERO_MAP_SIZE}`}
		focusable="false"
		class="absolute top-[42%] left-1/2 h-[64%] w-[92%] max-w-[520px] -translate-x-1/2 -translate-y-1/2 overflow-visible opacity-55 transition-opacity duration-300 lg:top-[46%] lg:right-[2%] lg:left-auto lg:h-[84%] lg:w-[46%] lg:max-w-[760px] lg:translate-x-0 lg:opacity-100"
	>
		<defs>
			<linearGradient id="hm-riau-fill" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#01AFEE" stop-opacity="0.54" />
				<stop offset="100%" stop-color="#0D6AA3" stop-opacity="0.24" />
			</linearGradient>
		</defs>

		<!-- Layer radar di bawah polygon Riau -->
		<g transform={`translate(${bx} ${by})`} fill="none" stroke="#58C7F4">
			<circle r="92" stroke-opacity="0.24" stroke-width="0.9" stroke-dasharray="4 6" />
			<circle r="168" stroke-opacity="0.15" stroke-width="0.8" />
			<circle r="252" stroke-opacity="0.09" stroke-width="0.7" />
			<line x1="-290" y1="0" x2="290" y2="0" stroke-opacity="0.08" stroke-width="0.7" />
			<line x1="0" y1="-250" x2="0" y2="250" stroke-opacity="0.08" stroke-width="0.7" />
			<path d="M 0 0 Q 68 -98 148 -124" stroke="#C7942F" stroke-opacity="0.5" stroke-width="1.2" stroke-dasharray="5 5" />
			<circle cx="148" cy="-124" r="2.5" fill="#C7942F" fill-opacity="0.85" stroke="none" />
		</g>

		<!-- Layer polygon 11 wilayah GeoJSON Riau -->
		{#if mapData?.features.length}
			<g class="drop-shadow-[0_0_14px_rgba(1,175,238,0.38)]">
				{#each mapData.features as feature (feature.id)}
					<path
						d={feature.d}
						fill="url(#hm-riau-fill)"
						stroke="#58C7F4"
						stroke-width="1.15"
						stroke-opacity="0.88"
						stroke-linejoin="round"
						vector-effect="non-scaling-stroke"
					/>
				{/each}
			</g>
		{/if}

		<!-- Layer beacon Pekanbaru di atas polygon -->
		<g transform={`translate(${bx} ${by})`}>
			<circle r="16" fill="none" stroke="#58C7F4" stroke-width="1.4" class="hm-pulse" />
			<circle r="7.5" fill="none" stroke="#C7942F" stroke-width="1.5" stroke-opacity="0.95" />
			<circle r="3.2" fill="#FFFFFF" />
		</g>
	</svg>

	<!-- 04. Gelombang spektrum RF margin bawah (full-width) -->
	<svg viewBox="0 0 1440 200" preserveAspectRatio="none" focusable="false" class="absolute inset-x-0 bottom-0 h-[26%] w-full opacity-80 lg:opacity-100">
		<defs>
			<linearGradient id="hm-wave" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0%" stop-color="#01AFEE" stop-opacity="0" />
				<stop offset="52%" stop-color="#58C7F4" stop-opacity="0.34" />
				<stop offset="100%" stop-color="#01AFEE" stop-opacity="0.08" />
			</linearGradient>
		</defs>
		<g fill="none" stroke="url(#hm-wave)" stroke-linecap="round">
			<path d="M 0 110 C 320 150, 580 28, 930 78 S 1260 118, 1440 12" stroke-width="1.4" />
			<path d="M 0 145 C 360 172, 650 72, 1020 108 S 1300 145, 1440 52" stroke-width="0.9" opacity="0.6" />
		</g>
	</svg>

	<!-- 05. Scrim keterbacaan teks (>= 4.5:1) -->
	<div class="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(4,27,53,.9)_0%,rgba(4,27,53,.56)_38%,rgba(4,27,53,0)_62%)] lg:block"></div>
	<div class="absolute inset-0 bg-[#041B35]/38 lg:hidden"></div>
</div>

<style>
	.hm-grid {
		background-image:
			linear-gradient(to right, rgba(88, 199, 244, 0.085) 1px, transparent 1px),
			linear-gradient(to bottom, rgba(88, 199, 244, 0.085) 1px, transparent 1px);
		background-size: 56px 56px;
		-webkit-mask-image: radial-gradient(ellipse 75% 56% at 50% 42%, #000 0%, transparent 100%);
		mask-image: radial-gradient(ellipse 75% 56% at 50% 42%, #000 0%, transparent 100%);
	}
	@media (min-width: 1024px) {
		.hm-grid {
			-webkit-mask-image: radial-gradient(ellipse 46% 62% at 74% 46%, #000 0%, transparent 100%);
			mask-image: radial-gradient(ellipse 46% 62% at 74% 46%, #000 0%, transparent 100%);
		}
	}
	.hm-pulse {
		transform-origin: 0 0;
		animation: hm-ping 3.8s cubic-bezier(0.16, 1, 0.3, 1) infinite;
	}
	@keyframes hm-ping {
		0% { transform: scale(0.5); opacity: 0.78; }
		100% { transform: scale(2.8); opacity: 0; }
	}
	@media (prefers-reduced-motion: reduce) {
		.hm-pulse { animation: none; opacity: 0.35; }
	}
</style>