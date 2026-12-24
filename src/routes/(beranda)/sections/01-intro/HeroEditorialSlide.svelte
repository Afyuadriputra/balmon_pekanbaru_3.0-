<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';

	import { Button } from '$lib/components/ui/button/index.js';

	import type { HeroData } from '../../data/01-intro';

	import HeroMapBackdrop from './HeroMapBackdrop.svelte';

	let {
		data
	}: {
		data: HeroData;
	} = $props();
</script>

<div class="editorial-slide">
	<div class="editorial-grid">

		<div class="editorial-content">

			<div class="eyebrow">
				<span aria-hidden="true"></span>

				<p>{data.eyebrow}</p>
			</div>

			<h2 class="editorial-title">
				{data.title.first}

				<span>
					{data.title.second}
				</span>
			</h2>

			<p class="editorial-description">
				{data.description}
			</p>

			<Button
				href={data.action.target.href}
				size="lg"
				class="group mt-6 min-h-12 rounded-lg bg-white px-6 font-semibold text-[#041B35] shadow-none hover:bg-[#DFF6FF] focus-visible:ring-2 focus-visible:ring-[#58C7F4]"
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

		<div class="editorial-visual">
			<HeroMapBackdrop />
		</div>
	</div>

	<div
		class="slogan"
		aria-label={data.slogan.label}
	>
		<div class="slogan-label">
			<span aria-hidden="true"></span>
			{data.slogan.label}
			<span aria-hidden="true"></span>
		</div>

		<div class="slogan-items">
			{#each data.slogan.items as item, index (item)}
				{#if index > 0}
					<span
						class="slogan-dot"
						aria-hidden="true"
					>
						·
					</span>
				{/if}

				<span>{item}</span>
			{/each}
		</div>
	</div>
</div>

<style>
	.editorial-slide {
		display: flex;
		flex: 1;
		flex-direction: column;

		padding-block: 18px;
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

		min-width: 0;
	}

	.eyebrow {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.eyebrow > span {
		width: 26px;
		height: 1px;

		background: #d8aa43;
	}

	.eyebrow p {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;

		color: #cbd5e1;
	}

	.editorial-title {
		margin-top: 20px;

		font-size: clamp(2.6rem, 4.6vw, 5.2rem);
		font-weight: 650;
		line-height: 1.04;
		letter-spacing: -0.045em;

		color: #ffffff;
	}

	.editorial-title span {
		display: block;
		color: #58c7f4;
	}

	.editorial-description {
		max-width: 48ch;
		margin-top: 22px;

		font-size: clamp(1rem, 1.2vw, 1.125rem);
		line-height: 1.75;

		color: #cbd5e1;
	}

	.editorial-visual {
		min-width: 0;
	}

	.slogan {
		display: flex;
		flex-direction: column;
		align-items: center;

		margin-top: 24px;
		gap: 8px;
	}

	.slogan-label {
		display: flex;
		align-items: center;
		gap: 10px;

		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.18em;

		color: #d8aa43;
	}

	.slogan-label span {
		width: 16px;
		height: 1px;

		background: #d8aa43;
	}

	.slogan-items {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 10px;

		font-size: 0.95rem;
		font-weight: 600;
	}

	.slogan-dot {
		color: #58c7f4;
	}

	@media (max-width: 900px) {
		.editorial-grid {
			grid-template-columns: 1fr;
			gap: 24px;

			padding-block: 24px 0;
		}

		.editorial-title {
			font-size: clamp(2.5rem, 7.2vw, 4rem);
		}

		.editorial-description {
			margin-top: 16px;
		}
	}
</style>