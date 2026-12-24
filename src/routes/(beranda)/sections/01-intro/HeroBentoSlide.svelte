<script lang="ts">
	import {
		ArrowRight,
		ArrowUpRight,
		ImageOff,
		Play
	} from '@lucide/svelte';

	import type {
		HeroBentoData,
		HeroBentoArticleSlot,
		HeroBentoLeadersSlot,
		HeroBentoVideoSlot
	} from '../../data/01-intro';

	let {
		data
	}: {
		data: HeroBentoData;
	} = $props();

	let failedImages = $state<Record<string, boolean>>({});

	function markFailed(src: string) {
		failedImages[src] = true;
	}
</script>

<!-- Reusable image -->
{#snippet media(
	src: string,
	alt: string,
	focalPoint = 'center'
)}
	{#if src && !failedImages[src]}
		<img
			{src}
			{alt}
			loading="lazy"
			decoding="async"
			onerror={() => markFailed(src)}
			class="media-image"
			class:top-focus={focalPoint === 'top'}
		/>
	{:else}
		<div class="image-fallback" aria-hidden="true">
			<ImageOff size={25} strokeWidth={1.5} />
		</div>
	{/if}
{/snippet}

<!-- Article Card -->
{#snippet articleCard(
	item: HeroBentoArticleSlot,
	featured = false
)}
	<a
		href={item.target.href}
		data-sveltekit-preload-data="hover"
		class="editorial-card"
		class:featured
	>
		<div class="card-media">
			{@render media(
				item.image.source.src,
				item.image.alt,
				item.focalPoint ?? 'center'
			)}
		</div>

		<div class="card-content">
			<div class="card-copy">
				<p class="card-category">
					{item.eyebrow}
				</p>

				<h3 class="card-title">
					{item.title}
				</h3>

				{#if item.meta}
					<p class="card-meta">
						{item.meta}
					</p>
				{/if}
			</div>

			<span class="card-arrow" aria-hidden="true">
				<ArrowRight
					size={featured ? 22 : 16}
					strokeWidth={1.7}
				/>
			</span>
		</div>
	</a>
{/snippet}

<!-- Organization Card -->
{#snippet leadersCard(item: HeroBentoLeadersSlot)}
	<a
		href={item.target.href}
		data-sveltekit-preload-data="hover"
		class="editorial-card"
	>
		<div
			class="leaders-media"
			style:grid-template-columns={`repeat(${Math.max(
				1,
				Math.min(4, item.leaders.length)
			)}, minmax(0, 1fr))`}
		>
			{#each item.leaders as leader (leader.id)}
				<div class="leader-image">
					{#if leader.photoUrl && !failedImages[leader.photoUrl]}
						<img
							src={leader.photoUrl}
							alt={leader.photoAlt}
							loading="lazy"
							decoding="async"
							onerror={() => markFailed(leader.photoUrl)}
						/>
					{:else}
						<span>{leader.initials}</span>
					{/if}
				</div>
			{/each}
		</div>

		<div class="card-content">
			<div class="card-copy">
				<p class="card-category">
					{item.eyebrow}
				</p>

				<h3 class="card-title">
					{item.title}
				</h3>

				<p class="card-meta">
					{item.meta}
				</p>
			</div>

			<ArrowRight
				size={16}
				aria-hidden="true"
			/>
		</div>
	</a>
{/snippet}

<!-- Video Card -->
{#snippet videoCard(item: HeroBentoVideoSlot)}
	<a
		href={item.target.href}
		target="_blank"
		rel="noopener noreferrer"
		aria-label={`${item.ariaLabel} (buka di tab baru)`}
		class="editorial-card"
	>
		<div class="card-media video-media">

			{@render media(
				item.thumbnail.source.src,
				item.thumbnail.alt
			)}

			<div class="video-overlay"></div>

			<span class="video-play" aria-hidden="true">
				<Play
					size={23}
					fill="currentColor"
				/>
			</span>
		</div>

		<div class="card-content">
			<div class="card-copy">
				<p class="card-category">
					{item.eyebrow}
				</p>

				<h3 class="card-title">
					{item.title}
				</h3>

				<p class="card-meta">
					{item.meta}
				</p>
			</div>

			<ArrowUpRight
				size={19}
				aria-hidden="true"
			/>
		</div>
	</a>
{/snippet}

<div class="bento-slide">

	<!-- Editorial Header -->
	<div class="bento-header">
		<div class="bento-heading">

			<p class="bento-eyebrow">
				{data.eyebrow}
			</p>

			<h2>
				{data.title.first}

				<span>
					{data.title.second}
				</span>
			</h2>
		</div>

		<div class="bento-introduction">

			<p>{data.description}</p>

			<div class="bento-actions">
				{#each data.actions as action (action.label)}
					<a
						href={action.target.href}
						data-sveltekit-preload-data="hover"
						class="hero-action"
						class:primary-action={action.kind === 'primary'}
					>
						{action.label}

						{#if action.kind === 'primary'}
							<ArrowRight
								size={16}
								aria-hidden="true"
							/>
						{/if}
					</a>
				{/each}
			</div>
		</div>
	</div>

	<!-- Asymmetric Bento -->
	<div class="editorial-grid">

		<div class="lead-slot">
			{@render articleCard(data.slots.lead, true)}
		</div>

		<div class="compact-top">
			{@render articleCard(data.slots.compactTop)}
		</div>

		<div class="compact-bottom">
			{#if data.slots.compactBottom.variant === 'leaders'}
				{@render leadersCard(
					data.slots.compactBottom
				)}
			{:else}
				{@render articleCard(
					data.slots.compactBottom
				)}
			{/if}
		</div>

		<div class="side-slot">
			{#if data.slots.sideFeature.variant === 'video'}
				{@render videoCard(data.slots.sideFeature)}
			{:else}
				{@render articleCard(data.slots.sideFeature)}
			{/if}
		</div>

	</div>
</div>

<style>
	.bento-slide {
		display: flex;
		flex: 1;
		flex-direction: column;

		gap: clamp(20px, 2.5vw, 32px);

		padding-block: 26px 8px;
	}

	.bento-header {
		display: grid;

		grid-template-columns:
			minmax(0, 7fr)
			minmax(0, 5fr);

		gap: 40px;
		align-items: end;
	}

	.bento-eyebrow {
		margin-bottom: 12px;

		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;

		color: #d8aa43;
	}

	.bento-heading h2 {
		font-size: clamp(2rem, 3.4vw, 3.75rem);
		font-weight: 650;
		letter-spacing: -0.04em;
		line-height: 1.08;
	}

	.bento-heading h2 span {
		display: block;
		color: #58c7f4;
	}

	.bento-introduction p {
		max-width: 50ch;

		font-size: 0.95rem;
		line-height: 1.7;

		color: #cbd5e1;
	}

	.bento-actions {
		display: flex;
		flex-wrap: wrap;

		gap: 12px;
		margin-top: 20px;
	}

	.hero-action {
		display: inline-flex;
		align-items: center;
		justify-content: center;

		min-height: 48px;
		padding: 12px 18px;

		gap: 10px;

		border-radius: 9px;
		border: 1px solid rgba(255, 255, 255, 0.25);

		font-size: 0.85rem;
		font-weight: 600;

		color: #fff;

		transition:
			background 180ms ease,
			border-color 180ms ease;
	}

	.hero-action:hover {
		background: rgba(255, 255, 255, 0.1);
		border-color: #58c7f4;
	}

	.primary-action {
		background: #fff;
		color: #041b35;
	}

	.primary-action:hover {
		background: #dff6ff;
	}

	.editorial-grid {
		display: grid;
		flex: 1;

		grid-template-columns:
			minmax(0, 6fr)
			minmax(0, 3fr)
			minmax(0, 3fr);

		grid-template-rows: repeat(2, minmax(190px, 1fr));

		gap: 14px;

		min-height: 420px;
	}

	.lead-slot {
		grid-column: 1;
		grid-row: 1 / 3;
	}

	.compact-top {
		grid-column: 2;
		grid-row: 1;
	}

	.compact-bottom {
		grid-column: 2;
		grid-row: 2;
	}

	.side-slot {
		grid-column: 3;
		grid-row: 1 / 3;
	}

	.editorial-card {
		display: flex;
		flex-direction: column;

		height: 100%;
		min-width: 0;

		overflow: hidden;

		border: 1px solid rgba(255, 255, 255, 0.14);
		border-radius: 14px;

		background: #082541;
		color: #fff;

		transition:
			border-color 200ms ease,
			background 200ms ease;
	}

	.editorial-card:hover {
		border-color: #58c7f4;
		background: #0e3152;
	}

	.card-media {
		position: relative;

		flex: 1;
		min-height: 110px;
		overflow: hidden;

		background: #0b2946;
	}

	.media-image {
		position: absolute;
		inset: 0;

		width: 100%;
		height: 100%;

		object-fit: cover;
		object-position: center;

		transition: transform 500ms cubic-bezier(.2, 0, 0, 1);
	}

	.top-focus {
		object-position: 50% 20%;
	}

	.editorial-card:hover .media-image {
		transform: scale(1.035);
	}

	.image-fallback {
		position: absolute;
		inset: 0;

		display: grid;
		place-items: center;

		color: #9bbbd5;
	}

	.card-content {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;

		gap: 12px;

		padding: 15px;
	}

	.card-copy {
		min-width: 0;
	}

	.card-category {
		font-size: 0.7rem;
		font-weight: 650;
		line-height: 1.5;

		color: #6dd2fa;
	}

	.card-title {
		margin-top: 5px;

		font-size: 0.94rem;
		font-weight: 650;
		line-height: 1.35;
		overflow-wrap: anywhere;
	}

	.card-meta {
		margin-top: 8px;

		font-size: 0.7rem;
		line-height: 1.5;

		color: #b9ccdf;
	}

	.card-arrow {
		flex-shrink: 0;
		color: #8cdcff;

		transition: transform 180ms ease;
	}

	.editorial-card:hover .card-arrow {
		transform: translateX(3px);
	}

	.featured .card-content {
		padding: clamp(18px, 2vw, 28px);
	}

	.featured .card-title {
		font-size: clamp(1.25rem, 2.2vw, 2rem);
		letter-spacing: -0.025em;
		line-height: 1.25;
	}

	.featured .card-category {
		font-size: 0.75rem;
	}

	.leaders-media {
		display: grid;
		flex: 1;
		gap: 5px;

		min-height: 100px;
		padding: 8px;

		background: #0a2c49;
	}

	.leader-image {
		display: grid;
		place-items: center;

		min-height: 0;
		overflow: hidden;
		border-radius: 6px;

		background: #143a5d;
	}

	.leader-image img {
		width: 100%;
		height: 100%;

		object-fit: cover;
		object-position: 50% 20%;
	}

	.video-overlay {
		position: absolute;
		inset: 0;

		background: rgba(4, 27, 53, 0.2);
	}

	.video-play {
		position: absolute;
		top: 50%;
		left: 50%;

		display: grid;
		place-items: center;

		width: 54px;
		height: 54px;

		transform: translate(-50%, -50%);

		border-radius: 50%;

		background: #fff;
		color: #052747;
	}

	:global(.bento-slide a:focus-visible) {
		outline: 3px solid #58c7f4;
		outline-offset: 3px;
	}

	@media (max-width: 1023px) {
		.bento-header {
			grid-template-columns: 1fr;
			gap: 18px;
		}

		.editorial-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			grid-template-rows: auto;
			min-height: auto;
		}

		.lead-slot {
			grid-area: auto;
			grid-column: 1 / -1;
			min-height: 300px;
		}

		.compact-top,
		.compact-bottom,
		.side-slot {
			grid-area: auto;
			min-height: 190px;
		}

		.side-slot {
			grid-column: 1 / -1;
		}
	}

	@media (max-width: 480px) {
		.editorial-grid {
			gap: 10px;
		}

		.card-content {
			padding: 12px;
		}

		.card-title {
			font-size: 0.85rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.media-image,
		.card-arrow,
		.editorial-card,
		.hero-action {
			transition: none;
		}

		.editorial-card:hover .media-image {
			transform: none;
		}
	}
</style>