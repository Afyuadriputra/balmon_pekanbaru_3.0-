
<script lang="ts">
	import sumatraMapUrl from '$lib/assets/hero/sumatra-riau-hero-polished.svg';
</script>

<div class="map-stage" aria-hidden="true">

	<!-- Ambient illumination -->
	<div class="map-ambient"></div>

	<!-- Technical coordinate field -->
	<div class="coordinate-grid"></div>

	<!-- Radio coverage rings -->
	<div class="radio-rings">
		<span></span>
		<span></span>
		<span></span>
	</div>

	<!-- Project's existing map -->
	<div class="map-art">
		<img
			src={sumatraMapUrl}
			alt=""
			width="245"
			height="210"
			loading="eager"
			decoding="async"
			draggable="false"
		/>
	</div>

	<!-- Spectrum decoration -->
	<svg
		class="spectrum-wave"
		viewBox="0 0 800 200"
		preserveAspectRatio="none"
		focusable="false"
	>
		<defs>
			<linearGradient id="hero-wave-gradient">
				<stop
					offset="0%"
					stop-color="#01AFEE"
					stop-opacity="0"
				/>

				<stop
					offset="50%"
					stop-color="#58C7F4"
					stop-opacity=".35"
				/>

				<stop
					offset="100%"
					stop-color="#01AFEE"
					stop-opacity=".04"
				/>
			</linearGradient>
		</defs>

		<g
			fill="none"
			stroke="url(#hero-wave-gradient)"
			stroke-linecap="round"
		>
			<path
				d="M0 145 C180 80 350 185 550 80 S720 40 800 70"
				stroke-width="1.2"
			/>

			<path
				d="M0 170 C210 135 320 210 570 110 S740 75 800 90"
				stroke-width=".7"
			/>
		</g>
	</svg>

</div>

<style>
	.map-stage {
		position: relative;
		isolation: isolate;

		display: grid;
		place-items: center;

		width: 100%;
		min-width: 0;

		overflow: hidden;
		pointer-events: none;
	}

	/* Ambient glow */

	.map-ambient {
		position: absolute;
		inset: 0;

		background: radial-gradient(
			ellipse,
			rgba(1, 175, 238, 0.16),
			transparent 68%
		);
	}

	/* Technical grid */

	.coordinate-grid {
		position: absolute;
		inset: 0;

		background-image:
			linear-gradient(
				rgba(88, 199, 244, 0.055) 1px,
				transparent 1px
			),
			linear-gradient(
				90deg,
				rgba(88, 199, 244, 0.055) 1px,
				transparent 1px
			);

		background-size: 48px 48px;

		mask-image: radial-gradient(
			ellipse,
			#000 12%,
			transparent 72%
		);
	}

	/* Radio frequency rings */

	.radio-rings {
		position: absolute;

		display: grid;
		place-items: center;

		width: 85%;
		aspect-ratio: 1;
	}

	.radio-rings span {
		position: absolute;

		width: 90%;
		aspect-ratio: 1;

		border: 1px solid rgba(88, 199, 244, 0.1);
		border-radius: 50%;
	}

	.radio-rings span:nth-child(2) {
		width: 65%;
		border-color: rgba(88, 199, 244, 0.14);
	}

	.radio-rings span:nth-child(3) {
		width: 40%;

		border-style: dashed;
		border-color: rgba(88, 199, 244, 0.17);
	}

	/* Existing geographical artwork */

	.map-art {
		position: relative;
		z-index: 1;

		width: min(100%, 70svh, 760px);
		aspect-ratio: 244.70537 / 209.80556;
	}

	.map-art img {
		display: block;

		width: 100%;
		height: 100%;

		object-fit: contain;
		object-position: center;

		filter: drop-shadow(
			0 0 16px rgba(1, 175, 238, 0.16)
		);
	}

	/* Decorative spectrum wave */

	.spectrum-wave {
		position: absolute;

		inset-inline: 0;
		bottom: 0;

		width: 100%;
		height: 24%;
	}

	@media (max-width: 900px) {
		.map-art {
			width: min(100%, 520px);
		}

		.radio-rings {
			width: min(85%, 440px);
		}
	}

	@media (max-width: 640px) {
		.map-art {
			width: min(100%, 320px);
		}

		.radio-rings {
			width: min(85%, 300px);
		}

		.coordinate-grid {
			background-size: 32px 32px;
		}
	}
</style>
