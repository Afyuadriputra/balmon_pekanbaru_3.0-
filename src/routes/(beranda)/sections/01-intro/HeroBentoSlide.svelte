
<script lang="ts">
	import {
		ArrowRight,
		ArrowUpRight,
		ImageOff,
		Play,
		RadioTower
	} from '@lucide/svelte';

	import type {
		HeroBentoData,
		HeroBentoArticleSlot,
		HeroBentoLeadersSlot,
		HeroBentoLeaderItem,
		HeroBentoVideoSlot
	} from '../../data/01-intro';

	let { data }: { data: HeroBentoData } = $props();

	let failedImages = $state<Record<string, boolean>>({});

	function markFailed(src: string) {
		failedImages[src] = true;
	}

	/**
	 * Display name for leadership preview.
	 * Preserve the original name and academic titles in source data.
	 */
	function getLeaderDisplayName(
		leader: HeroBentoLeaderItem
	): string {
		const name = leader.name
			.split(',')[0]
			.trim();

		return name || leader.initials;
	}
</script>

<!-- =========================================
     SHARED IMAGE RENDERER
========================================= -->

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
			<ImageOff size={24} strokeWidth={1.5} />

			<span>Media tidak tersedia</span>
		</div>
	{/if}
{/snippet}

<!-- =========================================
     01. LEAD STORY
========================================= -->

{#snippet featuredCard(item: HeroBentoArticleSlot)}
	<a
		href={item.target.href}
		data-sveltekit-preload-data="hover"
		class="editorial-card featured-card"
	>
		<div class="featured-media">
			{@render media(
				item.image.source.src,
				item.image.alt,
				item.focalPoint ?? 'center'
			)}
		</div>

		<div
			class="featured-overlay"
			aria-hidden="true"
		></div>

		<div class="featured-content">
			<p class="card-category">
				{item.eyebrow}
			</p>

			<h3 class="featured-title">
				{item.title}
			</h3>

			<div class="card-footer">
				{#if item.meta}
					<p class="card-meta">
						{item.meta}
					</p>
				{/if}

				<span class="card-arrow" aria-hidden="true">
					<ArrowRight
						size={18}
						strokeWidth={1.6}
					/>
				</span>
			</div>
		</div>
	</a>
{/snippet}

<!-- =========================================
     02. COMPACT ARTICLE
========================================= -->

{#snippet compactCard(item: HeroBentoArticleSlot)}
	<a
		href={item.target.href}
		data-sveltekit-preload-data="hover"
		class="editorial-card compact-card"
	>
		<div class="compact-content">
			<div class="compact-copy">
				<p class="card-category">
					{item.eyebrow}
				</p>

				<h3 class="compact-title">
					{item.title}
				</h3>
			</div>

			{#if item.meta}
				<p class="card-meta">
					{item.meta}
				</p>
			{/if}
		</div>

		<div class="compact-media">
			{@render media(
				item.image.source.src,
				item.image.alt,
				item.focalPoint ?? 'center'
			)}
		</div>
	</a>
{/snippet}

<!-- =========================================
     03. ORGANIZATION & LEADERSHIP
========================================= -->

{#snippet leadersCard(item: HeroBentoLeadersSlot)}
	<a
		href={item.target.href}
		data-sveltekit-preload-data="hover"
		class="editorial-card leaders-card"
	>
		<!-- Leadership Header -->

		<div class="leaders-header">
			<div class="leaders-copy">
				<p class="card-category">
					{item.eyebrow}
				</p>

				<h3 class="leaders-title">
					{item.title}
				</h3>

				{#if item.meta}
					<p class="card-meta">
						{item.meta}
					</p>
				{/if}
			</div>

			<span
				class="card-arrow"
				aria-hidden="true"
			>
				<ArrowRight
					size={18}
					strokeWidth={1.6}
				/>
			</span>
		</div>

		<!-- Leadership Directory -->

		<ul
			class="leaders-grid"
			aria-label="Pimpinan Balmon Pekanbaru"
			style:--leader-count={Math.max(
				1,
				Math.min(item.leaders.length, 4)
			)}
		>
			{#each item.leaders as leader (leader.id)}
				<li
					class="leader-item"
					title={`${leader.name} — ${leader.role}`}
				>
					<!-- Profile Photo -->

					<div class="leader-avatar">
						{#if leader.photoUrl && !failedImages[leader.photoUrl]}
							<img
								src={leader.photoUrl}
								alt=""
								width="64"
								height="64"
								loading="lazy"
								decoding="async"
								onerror={() =>
									markFailed(leader.photoUrl)}
							/>
						{:else}
							<span aria-hidden="true">
								{leader.initials}
							</span>
						{/if}
					</div>

					<!-- Display Name -->

					<span class="leader-name">
						{getLeaderDisplayName(leader)}
					</span>
				</li>
			{/each}
		</ul>

		<!-- Leadership Footer -->

		<div class="leaders-footer">
			<span>
				Lihat profil lengkap pimpinan
			</span>

			<ArrowUpRight
				size={14}
				strokeWidth={1.7}
				aria-hidden="true"
			/>
		</div>
	</a>
{/snippet}

<!-- =========================================
     04. OFFICIAL VIDEO
========================================= -->

{#snippet videoCard(item: HeroBentoVideoSlot)}
	<a
		href={item.target.href}
		target="_blank"
		rel="noopener noreferrer"
		aria-label={`${item.ariaLabel} (buka di tab baru)`}
		class="editorial-card video-card"
	>
		<div class="video-media">
			{@render media(
				item.thumbnail.source.src,
				item.thumbnail.alt
			)}

			<div
				class="video-overlay"
				aria-hidden="true"
			></div>

			<span
				class="video-play"
				aria-hidden="true"
			>
				<Play
					size={22}
					strokeWidth={1.5}
					fill="currentColor"
				/>
			</span>
		</div>

		<p class="video-category card-category">
			{item.eyebrow}
		</p>

		<div class="video-content">
			<h3 class="video-title">
				{item.title}
			</h3>

			<div class="card-footer">
				{#if item.meta}
					<p class="card-meta">
						{item.meta}
					</p>
				{/if}

				<span
					class="card-arrow"
					aria-hidden="true"
				>
					<ArrowUpRight
						size={18}
						strokeWidth={1.6}
					/>
				</span>
			</div>
		</div>
	</a>
{/snippet}

<!-- =========================================
     MAIN BENTO SLIDE
========================================= -->

<div class="bento-slide">

	<!-- Editorial Header -->

	<div class="bento-header">
		<div class="bento-heading">

			<div class="bento-eyebrow">
				<span aria-hidden="true"></span>

				<p>{data.eyebrow}</p>
			</div>

			<h2 class="bento-title">
				{data.title.first}
				{data.title.second}
			</h2>

			<p class="bento-description">
				{data.description}
			</p>
		</div>

		<!-- Primary Actions -->

		<div class="bento-actions">
			{#each data.actions as action (action.label)}
				<a
					href={action.target.href}
					data-sveltekit-preload-data="hover"
					class="hero-action"
					class:primary-action={action.kind === 'primary'}
					class:secondary-action={action.kind !== 'primary'}
				>
					{#if action.kind !== 'primary'}
						<RadioTower
							size={16}
							strokeWidth={1.7}
							aria-hidden="true"
						/>
					{/if}

					{action.label}

					{#if action.kind === 'primary'}
						<ArrowRight
							size={16}
							strokeWidth={1.7}
							aria-hidden="true"
						/>
					{/if}
				</a>
			{/each}
		</div>
	</div>

	<!-- Asymmetric Editorial Grid -->

	<div class="editorial-grid">

		<!-- Lead Story -->

		<div class="lead-slot">
			{@render featuredCard(data.slots.lead)}
		</div>

		<!-- Public Service Article -->

		<div class="compact-top">
			{@render compactCard(data.slots.compactTop)}
		</div>

		<!-- Leadership / Organization -->

		<div class="compact-bottom">
			{#if data.slots.compactBottom.variant === 'leaders'}
				{@render leadersCard(
					data.slots.compactBottom
				)}
			{:else}
				{@render compactCard(
					data.slots.compactBottom
				)}
			{/if}
		</div>

		<!-- Video / Side Feature -->

		<div class="side-slot">
			{#if data.slots.sideFeature.variant === 'video'}
				{@render videoCard(
					data.slots.sideFeature
				)}
			{:else}
				{@render featuredCard(
					data.slots.sideFeature
				)}
			{/if}
		</div>

	</div>
</div>

<style>
	/* =========================================
	   01. DESIGN TOKENS
	========================================= */

	.bento-slide {
		--ink: #0a0a0b;
		--muted: #52525b;
		--dark-muted: #b4b4bc;
		--surface: #ffffff;
		--border: #e2e2e7;
		--signal-red: #9b0010;
		--radius: 16px;

		display: flex;
		flex: 1;
		flex-direction: column;

		width: 100%;
		min-width: 0;

		gap: 24px;
		padding-block: 16px 4px;

		font-family: inherit;
		color: var(--ink);
	}

	/* =========================================
	   02. EDITORIAL HEADER
	========================================= */

	.bento-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;

		gap: 24px;
	}

	.bento-heading {
		display: flex;
		flex: 1;
		flex-direction: column;

		min-width: 0;
		gap: 8px;
	}

	.bento-eyebrow {
		display: flex;
		align-items: center;

		gap: 12px;

		font-family: inherit;
		font-size: 0.75rem;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.08em;

		color: var(--muted);
	}

	.bento-eyebrow > span {
		flex-shrink: 0;

		width: 24px;
		height: 1px;

		background: #a1a1aa;
	}

	.bento-title {
		font-family: inherit;
		font-size: clamp(1.75rem, 3.2vw, 2.75rem);
		font-weight: 800;
		line-height: 1.08;
		letter-spacing: -0.035em;

		text-wrap: balance;
		color: var(--ink);
	}

	.bento-description {
		max-width: 52ch;

		font-size: 1rem;
		line-height: 1.55;

		text-wrap: pretty;
		color: var(--muted);
	}

	/* =========================================
	   03. ACTION BUTTONS
	========================================= */

	.bento-actions {
		display: flex;
		flex-wrap: wrap;
		flex-shrink: 0;

		gap: 12px;
	}

	.hero-action {
		display: inline-flex;
		align-items: center;
		justify-content: center;

		min-height: 48px;
		padding: 12px 24px;

		gap: 8px;

		border: 1px solid transparent;
		border-radius: 9999px;

		font-family: inherit;
		font-size: 0.875rem;
		font-weight: 600;
		text-decoration: none;

		color: #ffffff;

		transition:
			background-color 150ms ease,
			transform 150ms ease;
	}

	.primary-action {
		background: var(--ink);
	}

	.primary-action:hover {
		background: #27272a;
	}

	.secondary-action {
		background: var(--signal-red);
	}

	.secondary-action:hover {
		background: #79000d;
	}

	.hero-action:active {
		transform: scale(0.98);
	}

	/* =========================================
	   04. BENTO GRID 5:4:3
	========================================= */

	.editorial-grid {
		display: grid;
		flex: 1;

		grid-template-columns:
			minmax(0, 5fr)
			minmax(0, 4fr)
			minmax(0, 3fr);

		grid-template-rows:
			repeat(2, minmax(202px, auto));

		grid-template-areas:
			'lead compact-top    side'
			'lead compact-bottom side';

		gap: 16px;
		min-height: 420px;
	}

	.editorial-grid > div {
		min-width: 0;
		min-height: 0;
	}

	.lead-slot {
		grid-area: lead;
	}

	.compact-top {
		grid-area: compact-top;
	}

	.compact-bottom {
		grid-area: compact-bottom;
	}

	.side-slot {
		grid-area: side;
	}

	/* =========================================
	   05. CARD FOUNDATION
	========================================= */

	.editorial-card {
		position: relative;
		isolation: isolate;

		display: flex;
		flex-direction: column;

		width: 100%;
		height: 100%;
		min-width: 0;

		box-sizing: border-box;
		overflow: hidden;

		border: 1px solid var(--border);
		border-radius: var(--radius);

		background: var(--surface);
		color: var(--ink);

		text-decoration: none;

		transition: border-color 180ms ease;
	}

	.editorial-card:hover {
		border-color: #a1a1aa;
	}

	.card-category,
	.card-meta {
		font-family: inherit;
		font-size: 0.75rem;
		font-weight: 500;
		line-height: 1.4;

		overflow-wrap: anywhere;
		color: var(--muted);
	}

	.card-category {
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.card-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;

		gap: 10px;
	}

	.card-footer .card-meta {
		flex: 1;
		min-width: 0;
	}

	.card-arrow {
		display: inline-flex;
		flex-shrink: 0;

		transition: transform 150ms ease;
	}

	.editorial-card:hover .card-arrow {
		transform: translateX(3px);
	}

	/* =========================================
	   06. CARD MEDIA & FALLBACK
	========================================= */

	.media-image {
		position: absolute;
		inset: 0;

		display: block;

		width: 100%;
		height: 100%;

		object-fit: cover;
		object-position: center;

		transition:
			transform 350ms
			cubic-bezier(0.2, 0, 0, 1);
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

		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		gap: 8px;
		padding: 12px;

		background: #e5e5ea;
		color: var(--muted);
	}

	.image-fallback span {
		font-size: 0.75rem;
		text-align: center;
	}

	.featured-card .image-fallback,
	.video-card .image-fallback {
		background: #27272a;
		color: #b4b4bc;
	}

	/* =========================================
	   07. FEATURED STORY
	========================================= */

	.featured-card {
		justify-content: flex-end;

		min-height: 320px;

		border-color: #27272a;
		background: #0a0a0b;
		color: #ffffff;
	}

	.featured-media,
	.featured-overlay {
		position: absolute;
		inset: 0;
	}

	.featured-overlay {
		pointer-events: none;

		background: linear-gradient(
			to top,
			rgba(10, 10, 11, 0.98) 0%,
			rgba(10, 10, 11, 0.78) 30%,
			rgba(10, 10, 11, 0.15) 75%,
			transparent 100%
		);
	}

	.featured-content {
		position: relative;
		z-index: 1;

		display: flex;
		flex-direction: column;

		gap: 10px;
		padding: 24px;
	}

	.featured-title {
		font-size: clamp(1.25rem, 1.7vw, 1.5rem);
		font-weight: 750;
		line-height: 1.23;
		letter-spacing: -0.02em;

		text-wrap: balance;
		overflow-wrap: anywhere;
	}

	.featured-card .card-category,
	.featured-card .card-meta {
		color: var(--dark-muted);
	}

	/* =========================================
	   08. HORIZONTAL COMPACT ARTICLE
	========================================= */

	.compact-card {
		display: grid;

		grid-template-columns:
			minmax(0, 2fr)
			minmax(0, 1fr);

		min-height: 150px;
	}

	.compact-content {
		display: flex;
		flex-direction: column;
		justify-content: space-between;

		min-width: 0;

		gap: 16px;
		padding: 20px;
	}

	.compact-copy {
		display: flex;
		flex-direction: column;

		gap: 8px;
	}

	.compact-title {
		font-size: 0.9375rem;
		font-weight: 700;
		line-height: 1.4;

		overflow-wrap: anywhere;
	}

	.compact-media {
		position: relative;

		min-width: 0;
		overflow: hidden;

		background: #e5e5ea;
	}

	/* =========================================
	   09. LEADERSHIP CARD — REDESIGNED
	========================================= */

	.leaders-card {
		justify-content: space-between;

		min-width: 0;

		gap: 14px;
		padding: 20px;

		container-type: inline-size;
	}

	/* Leadership Header */

	.leaders-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;

		gap: 12px;
	}

	.leaders-copy {
		display: flex;
		flex-direction: column;

		min-width: 0;
		gap: 6px;
	}

	.leaders-title {
		font-family: inherit;
		font-size: 1.25rem;
		font-weight: 750;
		line-height: 1.25;
		letter-spacing: -0.015em;

		color: var(--ink);
	}

	/* Leadership Directory */

	.leaders-grid {
		display: grid;
		flex: 1;

		grid-template-columns:
			repeat(
				var(--leader-count, 4),
				minmax(0, 1fr)
			);

		align-content: center;
		align-items: start;

		width: 100%;
		min-width: 0;

		gap: 8px;
		margin: 0;
		padding: 4px 0;

		list-style: none;
	}

	/* Individual Leader */

	.leader-item {
		display: flex;
		flex-direction: column;
		align-items: center;

		min-width: 0;

		gap: 8px;

		text-align: center;
	}

	/* Profile Photo */

	.leader-avatar {
		position: relative;

		display: grid;
		flex-shrink: 0;
		place-items: center;

		width: min(100%, 54px);
		aspect-ratio: 1;

		overflow: hidden;

		border: 1px solid var(--border);
		border-radius: 50%;

		background: #f0f0f3;
		color: #27272a;

		transition:
			border-color 180ms ease,
			background-color 180ms ease;
	}

	.leader-avatar img {
		display: block;

		width: 100%;
		height: 100%;

		object-fit: cover;
		object-position: 50% 20%;
	}

	.leader-avatar span {
		font-family: inherit;
		font-size: 0.8125rem;
		font-weight: 700;
	}

	/* Leader Name */

	.leader-name {
		display: block;

		width: 100%;
		min-width: 0;

		font-family: inherit;
		font-size: 0.6875rem;
		font-weight: 600;
		line-height: 1.4;

		text-align: center;
		text-wrap: balance;
		overflow-wrap: anywhere;

		color: var(--ink);
	}

	/* Leadership Footer */

	.leaders-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;

		gap: 8px;
		padding-top: 12px;

		border-top: 1px solid var(--border);

		font-family: inherit;
		font-size: 0.75rem;
		font-weight: 500;
		line-height: 1.4;

		color: var(--muted);

		transition: color 150ms ease;
	}

	.leaders-footer :global(svg) {
		flex-shrink: 0;
	}

	.leaders-card:hover .leaders-footer {
		color: var(--ink);
	}

	.leaders-card:hover .leader-avatar {
		border-color: #a1a1aa;
		background: #e5e5ea;
	}

	/* Adapt to actual card width */

	@container (max-width: 260px) {
		.leaders-grid {
			grid-template-columns:
				repeat(2, minmax(0, 1fr));

			gap: 12px 8px;
		}

		.leader-avatar {
			width: min(100%, 44px);
		}
	}

	/* =========================================
	   10. VIDEO FEATURE
	========================================= */

	.video-card {
		justify-content: space-between;

		min-height: 320px;
		padding: 24px;

		border-color: #27272a;
		background: #0a0a0b;
		color: #ffffff;
	}

	.video-media {
		position: absolute;
		inset: 0;
	}

	.video-overlay {
		position: absolute;
		inset: 0;

		background: linear-gradient(
			to top,
			rgba(10, 10, 11, 0.98),
			rgba(10, 10, 11, 0.45) 58%,
			rgba(10, 10, 11, 0.35)
		);
	}

	.video-play {
		position: absolute;
		top: 50%;
		left: 50%;

		display: grid;
		place-items: center;

		width: 56px;
		height: 56px;

		transform: translate(-50%, -50%);

		border: 1px solid rgba(255, 255, 255, 0.3);
		border-radius: 50%;

		background: rgba(255, 255, 255, 0.15);
		backdrop-filter: blur(12px);

		color: #ffffff;
	}

	.video-play :global(svg) {
		margin-left: 3px;
	}

	.video-category,
	.video-content {
		position: relative;
		z-index: 1;
	}

	.video-card .card-category,
	.video-card .card-meta {
		color: var(--dark-muted);
	}

	.video-content {
		display: flex;
		flex-direction: column;

		gap: 12px;
	}

	.video-title {
		font-size: 1.25rem;
		font-weight: 750;
		line-height: 1.25;
		letter-spacing: -0.02em;

		overflow-wrap: anywhere;
	}

	/* =========================================
	   11. ACCESSIBILITY
	========================================= */

	.editorial-card:focus-visible,
	.hero-action:focus-visible {
		outline: 3px solid var(--hero-focus, #0052cc);
		outline-offset: 3px;
	}

	/* =========================================
	   12. TABLET
	========================================= */

	@media (max-width: 1100px) {
		.bento-header {
			flex-direction: column;
			align-items: flex-start;

			gap: 16px;
		}
	}

	@media (max-width: 1023px) {
		.editorial-grid {
			grid-template-columns:
				repeat(2, minmax(0, 1fr));

			grid-template-rows: auto;

			grid-template-areas:
				'lead lead'
				'compact-top compact-bottom'
				'side side';

			min-height: auto;
		}

		.featured-card {
			min-height: 340px;
		}

		.compact-card,
		.leaders-card {
			min-height: 190px;
		}

		.leaders-card {
			padding: 16px;
		}

		.leader-avatar {
			width: min(100%, 48px);
		}

		.video-card {
			min-height: 300px;
		}
	}

	/* =========================================
	   13. MOBILE
	========================================= */

	@media (max-width: 640px) {
		.bento-slide {
			gap: 24px;
			padding-block: 8px;
		}

		.bento-heading {
			gap: 12px;
		}

		.bento-title {
			font-size: 1.75rem;
			line-height: 1.12;
		}

		.bento-description {
			font-size: 0.875rem;
		}

		.bento-actions {
			width: 100%;

			flex-direction: column;

			gap: 8px;
		}

		.hero-action {
			width: 100%;
			min-height: 48px;
		}

		.editorial-grid {
			grid-template-columns: minmax(0, 1fr);

			grid-template-areas:
				'lead'
				'compact-top'
				'compact-bottom'
				'side';

			gap: 16px;
		}

		.featured-card {
			min-height: 260px;
		}

		.featured-content {
			padding: 16px;
		}

		.featured-title {
			font-size: 1.25rem;
		}

		.compact-card {
			min-height: 160px;
		}

		.compact-content,
		.leaders-card {
			padding: 16px;
		}

		.leaders-card {
			min-height: 190px;
			gap: 16px;
		}

		.leaders-title {
			font-size: 1.125rem;
		}

		.leaders-grid {
			gap: 8px;
		}

		.leader-avatar {
			width: min(100%, 48px);
		}

		.leader-name {
			font-size: 0.6875rem;
		}

		.video-card {
			min-height: 0;
			padding: 0;
		}

		.video-media {
			position: relative;

			width: 100%;
			aspect-ratio: 16 / 9;
		}

		.video-category {
			padding: 16px 16px 0;
		}

		.video-content {
			padding: 8px 16px 16px;
		}

		.video-play {
			width: 48px;
			height: 48px;
		}

		.video-overlay {
			background: rgba(10, 10, 11, 0.25);
		}
	}

	/* =========================================
	   14. REDUCED MOTION
	========================================= */

	@media (prefers-reduced-motion: reduce) {
		.editorial-card,
		.media-image,
		.card-arrow,
		.hero-action,
		.leader-avatar,
		.leaders-footer {
			transition: none;
		}

		.editorial-card:hover .media-image,
		.editorial-card:hover .card-arrow,
		.hero-action:active {
			transform: none;
		}
	}
</style>
