<script lang="ts">
	import type { LeaderCardView } from '$lib/types/institution';

	interface Props {
		title: string;
		description: string;
		leaders: readonly LeaderCardView[];
		eyebrow?: string;
		sectionId?: string;
		emptyMessage?: string;
	}

	let {
		title,
		description,
		leaders,
		eyebrow = '05 / Tata Kelola',
		sectionId = 'struktur-organisasi',
		emptyMessage = 'Data struktur pimpinan sedang dalam pembaruan.'
	}: Props = $props();

	let sectionEl = $state<HTMLElement | null>(null);
	let loadedPhotos = $state<Record<string, boolean>>({});
	let erroredPhotos = $state<Record<string, boolean>>({});
	let revealReady = $state(false);
	let revealedIds = $state<Record<string, boolean>>({});

	const principalLeader = $derived(
		leaders.find((leader) => leader.isLead) ?? leaders[0] ?? null
	);
	const teamLeaders = $derived(
		principalLeader ? leaders.filter((leader) => leader.id !== principalLeader.id) : []
	);

	const teamGridClass = $derived.by(() => {
		const count = teamLeaders.length;
		if (count === 1) return 'max-w-[280px] grid-cols-1';
		if (count === 2) return 'max-w-2xl grid-cols-1 sm:grid-cols-2';
		if (count === 4) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
		if (count === 3 || count === 5 || count % 3 === 0) {
			return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
		}
		return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
	});

	function isVacantLeader(leader: LeaderCardView): boolean {
		return leader.initials === '-' || /^[-–—\s]*$/.test(leader.name);
	}

	function trackImageLoad(node: HTMLImageElement, photoKey: string) {
		let currentKey = photoKey;
		let destroyed = false;

		const markLoaded = () => {
			if (!destroyed) loadedPhotos[currentKey] = true;
		};
		const markError = () => {
			if (!destroyed) erroredPhotos[currentKey] = true;
		};

		const syncCompleteState = () => {
			if (destroyed || !node.complete) return;
			if (node.naturalWidth > 0) markLoaded();
			else markError();
		};

		if (node.complete) {
			queueMicrotask(syncCompleteState);
		} else {
			node.addEventListener('load', markLoaded, { once: true });
			node.addEventListener('error', markError, { once: true });
		}

		return {
			update(nextKey: string) {
				currentKey = nextKey;
				if (node.complete) {
					queueMicrotask(syncCompleteState);
				}
			},
			destroy() {
				destroyed = true;
				node.removeEventListener('load', markLoaded);
				node.removeEventListener('error', markError);
			}
		};
	}

	// Scroll reveal sekali pakai (progressive enhancement & hormati prefers-reduced-motion)
	$effect(() => {
		const root = sectionEl;
		const leaderCount = leaders.length;
		if (typeof window === 'undefined' || !root || leaderCount === 0) return;

		const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
			revealReady = false;
			return;
		}

		const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-leader-reveal]'));
		if (targets.length === 0) return;

		const vh = window.innerHeight || 900;
		for (const el of targets) {
			const key = el.dataset.leaderReveal;
			if (key && el.getBoundingClientRect().top < vh * 0.96) {
				revealedIds[key] = true;
			}
		}

		revealReady = true;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					const key = (entry.target as HTMLElement).dataset.leaderReveal;
					if (key) revealedIds[key] = true;
					observer.unobserve(entry.target);
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
		);

		for (const el of targets) {
			const key = el.dataset.leaderReveal;
			if (key && !revealedIds[key]) {
				observer.observe(el);
			}
		}

		const onMotionChange = (event: MediaQueryListEvent) => {
			if (event.matches) {
				revealReady = false;
				observer.disconnect();
			}
		};
		motionQuery.addEventListener('change', onMotionChange);

		return () => {
			motionQuery.removeEventListener('change', onMotionChange);
			observer.disconnect();
		};
	});
</script>

{#snippet leaderPortrait(leader: LeaderCardView, featured: boolean)}
	{@const isVacant = isVacantLeader(leader)}
	{@const photoKey = !isVacant && leader.photoUrl ? `${leader.id}::${leader.photoUrl}` : ''}
	{@const showPhoto = Boolean(!isVacant && leader.photoUrl && !erroredPhotos[photoKey])}
	{@const isLoaded = Boolean(photoKey && loadedPhotos[photoKey])}

	<div class={['leader-frame', featured && 'leader-frame--featured']}>
		<!-- Placeholder Editorial Monogram & Motif Busur Sinyal RF -->
		<div class="leader-placeholder" aria-hidden="true">
			<svg
				class="leader-arcs"
				viewBox="0 0 240 300"
				fill="none"
				preserveAspectRatio="xMidYMid slice"
			>
				<circle cx="120" cy="144" r="56" stroke="currentColor" stroke-width="0.9" />
				<circle cx="120" cy="144" r="90" stroke="currentColor" stroke-width="0.75" />
				<circle
					cx="120"
					cy="144"
					r="128"
					stroke="currentColor"
					stroke-width="0.6"
					stroke-dasharray="3 5"
				/>
				<line x1="120" y1="0" x2="120" y2="300" stroke="currentColor" stroke-width="0.5" />
				<line x1="0" y1="144" x2="240" y2="144" stroke="currentColor" stroke-width="0.5" />
			</svg>

			<span class="leader-index">{leader.indexLabel}</span>

			<span
				class={[
					'leader-monogram',
					featured && 'leader-monogram--featured',
					isVacant && 'leader-monogram--vacant'
				]}
			>
				{isVacant ? '—' : leader.initials}
			</span>

			<span class="leader-placeholder-label">
				{isVacant ? 'Belum Terisi' : 'Foto Resmi'}
			</span>
		</div>

		<!-- Foto Asli (crossfade halus di atas placeholder saat siap) -->
		{#if showPhoto && leader.photoUrl}
			{#key photoKey}
				<img
					src={leader.photoUrl}
					alt={leader.photoAlt}
					width="400"
					height="500"
					loading="lazy"
					decoding="async"
					use:trackImageLoad={photoKey}
					data-loaded={isLoaded}
					class="leader-photo"
				/>
			{/key}
		{/if}

		<!-- Viewfinder Calibration Corners -->
		<span class="leader-corner leader-corner--tl" aria-hidden="true"></span>
		<span class="leader-corner leader-corner--tr" aria-hidden="true"></span>
		<span class="leader-corner leader-corner--bl" aria-hidden="true"></span>
		<span class="leader-corner leader-corner--br" aria-hidden="true"></span>
	</div>
{/snippet}

<section
	bind:this={sectionEl}
	id={sectionId}
	class="leader-section border-b border-border-subtle bg-section-bg"
	data-reveal-ready={revealReady}
>
	<div class="page-width px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
		<header class="max-w-2xl pb-8 lg:pb-10">
			<p class="section-index">{eyebrow}</p>
			<h2 class="mt-2">{title}</h2>
			<p class="meta mt-3 leading-relaxed">
				{description}
			</p>
		</header>

		{#if principalLeader}
			{@const isLeadVacant = isVacantLeader(principalLeader)}
			<!-- Pimpinan Utama (Featured Editorial Showcase) -->
			<article
				class="leader-lead-card leader-reveal grid grid-cols-1 gap-6 border-t border-border-subtle pt-8 sm:grid-cols-[240px_minmax(0,1fr)] sm:items-end sm:gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14"
				data-leader-reveal={principalLeader.id}
				data-revealed={revealedIds[principalLeader.id] ?? false}
				style="--reveal-delay: 0ms"
			>
				{@render leaderPortrait(principalLeader, true)}

				<div class="min-w-0 sm:pb-2">
					<div class="flex items-center gap-2.5">
						<span class="h-px w-6 shrink-0 bg-institutional-gold" aria-hidden="true"></span>
						<p class="leader-role">{principalLeader.role}</p>
					</div>

					<h3 class={['leader-name leader-name--lead mt-3', isLeadVacant && 'is-vacant']}>
						{isLeadVacant ? 'Posisi Belum Terisi' : principalLeader.name}
					</h3>

					{#if !isLeadVacant && principalLeader.grade.trim()}
						<p class="leader-grade mt-2.5 tabular-nums">{principalLeader.grade}</p>
					{/if}

					<div class="leader-lead-rule mt-6" aria-hidden="true">
						<span class="leader-baseline"></span>
					</div>
				</div>
			</article>

			<!-- Jajaran Tim Kerja Strategis -->
			{#if teamLeaders.length > 0}
				<div
					class={[
						'mt-12 grid gap-x-6 gap-y-10 sm:gap-x-7 lg:mt-14 lg:gap-x-8 lg:gap-y-12',
						teamGridClass
					]}
				>
					{#each teamLeaders as leader, idx (leader.id)}
						{@const isVacant = isVacantLeader(leader)}
						<article
							class="leader-card leader-reveal max-w-[260px] min-w-0 sm:max-w-none"
							data-leader-reveal={leader.id}
							data-revealed={revealedIds[leader.id] ?? false}
							style="--reveal-delay: {Math.min((idx + 1) * 55, 275)}ms"
						>
							{@render leaderPortrait(leader, false)}

							<div class="leader-meta-block mt-4 border-t border-border-light pt-3.5">
								<span class="leader-baseline" aria-hidden="true"></span>
								<p class="leader-role">{leader.role}</p>
								<h3 class={['leader-name mt-1.5', isVacant && 'is-vacant']}>
									{isVacant ? 'Belum Terisi' : leader.name}
								</h3>
								{#if !isVacant && leader.grade.trim()}
									<p class="leader-grade mt-1 tabular-nums">{leader.grade}</p>
								{/if}
							</div>
						</article>
					{/each}
				</div>
			{/if}
		{:else}
			<p class="border-t border-border-light pt-6 text-sm text-ink-muted">
				{emptyMessage}
			</p>
		{/if}
	</div>
</section>

<style>
	/* Scroll offset tepat di bawah Navbar global + sticky sub-nav halaman profil */
	section.leader-section {
		scroll-margin-top: 9.25rem;
	}

	@media (min-width: 1280px) {
		section.leader-section {
			scroll-margin-top: 10rem;
		}
	}

	p.section-index {
		font-size: 0.75rem;
		font-weight: 650;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-gold-accessible);
		font-variant-numeric: tabular-nums;
	}

	/* Bingkai potret 4:5 (seluruh warna mengambil token src/app.css agar aman High Contrast) */
	.leader-frame {
		position: relative;
		aspect-ratio: 4 / 5;
		width: 100%;
		max-width: 260px;
		overflow: hidden;
		border-radius: var(--radius-lg);
		border: 1px solid var(--color-border-subtle);
		background: linear-gradient(160deg, var(--color-surface-ice) 0%, var(--color-surface-soft) 100%);
		transition: border-color var(--duration-base) var(--ease-standard);
	}

	.leader-frame--featured {
		max-width: 280px;
	}

	@media (min-width: 640px) {
		.leader-frame {
			max-width: none;
		}
		.leader-frame--featured {
			max-width: 280px;
		}
	}

	/* Placeholder Editorial */
	.leader-placeholder {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		color: var(--color-ink-primary);
		user-select: none;
	}

	.leader-arcs {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		color: var(--color-ink-primary);
		opacity: 0.08;
		transform: scale(1);
		transform-origin: center;
		transition:
			transform 600ms var(--ease-enter),
			opacity var(--duration-smooth) var(--ease-standard);
	}

	.leader-index {
		position: absolute;
		top: 0.875rem;
		left: 0.875rem;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		color: var(--color-ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.leader-monogram {
		position: relative;
		font-size: clamp(2rem, 3.2vw, 2.75rem);
		font-weight: 600;
		letter-spacing: -0.04em;
		line-height: 1;
		color: var(--color-ink-primary);
		opacity: 0.78;
		transition:
			transform var(--duration-smooth) var(--ease-enter),
			opacity var(--duration-base) var(--ease-standard);
	}

	.leader-monogram--featured {
		font-size: clamp(2.5rem, 4vw, 3.5rem);
	}

	.leader-monogram--vacant {
		color: var(--color-ink-muted);
		opacity: 0.5;
	}

	.leader-placeholder-label {
		position: absolute;
		bottom: 0.875rem;
		left: 0.875rem;
		font-size: 0.6875rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-ink-muted);
	}

	/* Foto Asli (crossfade + optical zoom) */
	.leader-photo {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center top;
		opacity: 0;
		filter: saturate(0.92) contrast(1.02);
		transform: scale(1);
		transition:
			opacity var(--duration-smooth) var(--ease-enter),
			transform 520ms var(--ease-enter),
			filter 320ms var(--ease-standard);
	}

	.leader-photo[data-loaded='true'] {
		opacity: 1;
	}

	/* Viewfinder Corner Brackets */
	.leader-corner {
		position: absolute;
		width: 12px;
		height: 12px;
		border-color: var(--color-institutional-gold);
		border-style: solid;
		border-width: 0;
		opacity: 0;
		pointer-events: none;
		transition:
			opacity var(--duration-base) var(--ease-standard),
			transform 260ms var(--ease-enter);
	}

	.leader-corner--tl {
		top: 10px;
		left: 10px;
		border-top-width: 2px;
		border-left-width: 2px;
		transform: translate(-4px, -4px);
	}

	.leader-corner--tr {
		top: 10px;
		right: 10px;
		border-top-width: 2px;
		border-right-width: 2px;
		transform: translate(4px, -4px);
	}

	.leader-corner--bl {
		bottom: 10px;
		left: 10px;
		border-bottom-width: 2px;
		border-left-width: 2px;
		transform: translate(-4px, 4px);
	}

	.leader-corner--br {
		bottom: 10px;
		right: 10px;
		border-bottom-width: 2px;
		border-right-width: 2px;
		transform: translate(4px, 4px);
	}

	/* Metadata & Gold Baseline Draw */
	.leader-meta-block {
		position: relative;
	}

	.leader-lead-rule {
		position: relative;
		height: 1px;
		max-width: 16rem;
		background: var(--color-border-light);
	}

	.leader-baseline {
		position: absolute;
		top: -1px;
		left: 0;
		width: 100%;
		height: 2px;
		background: var(--color-institutional-gold);
		transform: scaleX(0);
		transform-origin: left center;
		transition: transform 280ms var(--ease-enter);
	}

	.leader-lead-rule .leader-baseline {
		transform: scaleX(0.35);
	}

	/* Tag element disertakan agar mengalahkan rule unlayered di src/lib/internal.css */
	p.leader-role {
		font-size: 0.75rem;
		font-weight: 600;
		line-height: 1.5;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-gold-accessible);
		overflow-wrap: break-word;
	}

	h3.leader-name {
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.4;
		letter-spacing: -0.015em;
		color: var(--color-ink-primary);
		overflow-wrap: break-word;
		transition: color var(--duration-fast) var(--ease-standard);
	}

	h3.leader-name--lead {
		font-size: clamp(1.375rem, 2.4vw, 1.875rem);
		line-height: 1.25;
		letter-spacing: -0.025em;
	}

	h3.leader-name.is-vacant {
		color: var(--color-ink-muted);
		font-weight: 500;
	}

	p.leader-grade {
		font-size: 0.8125rem;
		color: var(--color-ink-muted);
		line-height: 1.5;
	}

	/* Micro-Interaksi Hover (khusus pointer presisi) */
	@media (hover: hover) {
		:is(.leader-lead-card, .leader-card):hover .leader-frame {
			border-color: var(--color-komdigi-royal);
		}

		:is(.leader-lead-card, .leader-card):hover .leader-photo {
			filter: saturate(1) contrast(1.03);
			transform: scale(1.035);
		}

		:is(.leader-lead-card, .leader-card):hover .leader-arcs {
			opacity: 0.14;
			transform: scale(1.045);
		}

		:is(.leader-lead-card, .leader-card):hover .leader-monogram:not(.leader-monogram--vacant) {
			opacity: 1;
			transform: scale(1.04);
		}

		:is(.leader-lead-card, .leader-card):hover .leader-corner {
			opacity: 1;
			transform: translate(0, 0);
		}

		.leader-lead-card:hover .leader-lead-rule .leader-baseline,
		.leader-card:hover .leader-meta-block .leader-baseline {
			transform: scaleX(1);
		}

		:is(.leader-lead-card, .leader-card):hover h3.leader-name:not(.is-vacant) {
			color: var(--color-komdigi-royal);
		}
	}

	/* Scroll Reveal (progressive enhancement: tetap tampil penuh tanpa JS) */
	section.leader-section[data-reveal-ready='true'] .leader-reveal {
		opacity: 0;
		transform: translateY(14px);
		transition:
			opacity 420ms var(--ease-enter) var(--reveal-delay, 0ms),
			transform 420ms var(--ease-enter) var(--reveal-delay, 0ms);
	}

	section.leader-section[data-reveal-ready='true'] .leader-reveal[data-revealed='true'] {
		opacity: 1;
		transform: translateY(0);
	}

	@media print {
		.leader-reveal {
			opacity: 1 !important;
			transform: none !important;
		}
	}
</style>