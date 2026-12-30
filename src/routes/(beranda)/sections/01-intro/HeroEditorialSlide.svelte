<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';

	import { Button } from '$lib/components/ui/button/index.js';

	import type { HeroData } from '../../data/01-intro';

	import HeroMapBackdrop from './HeroMapBackdrop.svelte';

	let { data }: { data: HeroData } = $props();
</script>

<div class="editorial-slide">
	<div class="editorial-grid">
		<!-- Main Copy -->
		<div class="editorial-content">
			<div class="eyebrow">
				<span aria-hidden="true"></span>
				<p>{data.eyebrow}</p>
			</div>

			<h2 class="editorial-title">
				<span>{data.title.first}</span>

				<span class="title-accent">
					{data.title.second}
				</span>
			</h2>

			<p class="editorial-description">
				{data.description}
			</p>

			<div class="editorial-actions">
				<Button
					href={data.action.target.href}
					size="lg"
					class="group min-h-[52px] rounded-full bg-white px-8 font-semibold text-[#041B35] shadow-none hover:bg-[#DFF6FF] focus-visible:ring-2 focus-visible:ring-[#58C7F4]"
				>
					{data.action.label}

					<ArrowRight
						size={17}
						strokeWidth={1.8}
						aria-hidden="true"
						class="ml-1 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
					/>
				</Button>
			</div>

			<!-- 3T Brand Pillars -->
			<div class="slogan" aria-label={data.slogan.label}>
				<p class="slogan-label">
					{data.slogan.label}
				</p>

				<div class="slogan-items">
					{#each data.slogan.items as item, index (item)}
						{#if index > 0}
							<span class="slogan-dot" aria-hidden="true"> · </span>
						{/if}

						<span>{item}</span>
					{/each}
				</div>
			</div>
		</div>

		<!-- Existing Sumatra / Riau Asset -->
		<div class="editorial-visual">
			<HeroMapBackdrop />
		</div>
	</div>
</div>

<style>
	.editorial-slide {
		display: flex;
		flex: 1;
		flex-direction: column;

		min-width: 0;
		padding-block: 24px 12px;
	}

	.editorial-grid {
		display: grid;
		flex: 1;

		grid-template-columns:
			minmax(0, 6fr)
			minmax(0, 7fr);

		align-items: center;
		gap: clamp(24px, 3vw, 56px);
	}

	.editorial-content {
		position: relative;
		z-index: 2;

		display: flex;
		flex-direction: column;
		align-items: flex-start;

		min-width: 0;
	}

	/* Institutional eyebrow */

	.eyebrow {
		display: flex;
		align-items: center;

		gap: 12px;
	}

	.eyebrow > span {
		flex-shrink: 0;
		width: 26px;
		height: 1px;

		background: #d8aa43;
	}

	.eyebrow p {
		font-family: inherit;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.12em;

		text-transform: uppercase;
		color: #cbd5e1;
	}

	/* Editorial headline */

	.editorial-title {
		margin-top: 24px;

		font-size: clamp(2.6rem, 4.6vw, 5.2rem);
		font-weight: 750;
		line-height: 1.04;
		letter-spacing: -0.045em;

		text-wrap: balance;
		color: #ffffff;
	}

	.editorial-title span {
		display: block;
	}

	.editorial-title .title-accent {
		color: #58c7f4;
	}

	.editorial-description {
		max-width: 48ch;
		margin-top: 24px;

		font-size: clamp(1rem, 1.2vw, 1.125rem);
		line-height: 1.65;
		text-wrap: pretty;

		color: #cbd5e1;
	}

	.editorial-actions {
		margin-top: 28px;
	}

	.editorial-visual {
		position: relative;
		min-width: 0;
	}

	/* 3T institutional identity */

	.slogan {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;

		width: 100%;
		max-width: 440px;

		margin-top: 40px;
		padding-top: 24px;

		gap: 12px;

		border-top: 1px solid rgba(255, 255, 255, 0.15);
	}

	.slogan-label {
		font-family: inherit;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.08em;

		text-transform: uppercase;
		color: #d8aa43;
	}

	.slogan-items {
		display: flex;
		align-items: center;
		flex-wrap: wrap;

		gap: 10px;

		font-size: 0.875rem;
		font-weight: 600;
		color: #ffffff;
	}

	.slogan-dot {
		color: #58c7f4;
	}

	/* Tablet */

	@media (max-width: 900px) {
		.editorial-grid {
			grid-template-columns: minmax(0, 1fr);
			gap: 24px;
		}

		.editorial-title {
			font-size: clamp(2.5rem, 7vw, 4rem);
		}

		.editorial-visual {
			display: flex;
			justify-content: center;
		}

		.slogan {
			margin-top: 28px;
			padding-top: 16px;
		}
	}

	/* Mobile */

	@media (max-width: 640px) {
		.editorial-slide {
			padding-block: 12px;
		}

		.editorial-grid {
			gap: 16px;
		}

		.editorial-title {
			margin-top: 16px;

			font-size: clamp(2.125rem, 9vw, 3rem);
			letter-spacing: -0.04em;
		}

		.editorial-description {
			margin-top: 16px;

			font-size: 1rem;
		}

		.editorial-actions {
			width: 100%;
			margin-top: 24px;
		}

		.editorial-actions :global(a) {
			width: 100%;
			justify-content: center;
		}

		.slogan {
			justify-content: flex-start;
			gap: 8px;
		}

		.slogan-items {
			font-size: 0.8125rem;
			gap: 6px;
		}
	}
</style>
