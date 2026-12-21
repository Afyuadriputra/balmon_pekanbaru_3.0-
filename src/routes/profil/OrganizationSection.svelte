<script lang="ts">
	import type { LeaderCardView } from '$lib/types/institution';

	// [1] Props & State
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

	// [2] Hirarki Data & Grid Responsif
	const isVacant = (l: LeaderCardView) => l.initials === '-' || /^[-–—\s]*$/.test(l.name);
	const lead = $derived(leaders.find((l) => l.isLead) ?? leaders[0] ?? null);
	const team = $derived(lead ? leaders.filter((l) => l.id !== lead.id) : []);

	const teamGridClass = $derived.by(() => {
		const n = team.length;
		if (n === 1) return 'max-w-[180px] sm:max-w-[260px] grid-cols-1';
		if (n === 2) return 'max-w-2xl grid-cols-2';
		if (n === 4) return 'grid-cols-2 lg:grid-cols-4';
		if (n === 3 || n === 5 || n % 3 === 0) return 'grid-cols-2 sm:grid-cols-3';
		return 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4';
	});

	// [3] Image Load Tracker (cache-safe + fallback error)
	function trackImageLoad(node: HTMLImageElement, key: string) {
		let destroyed = false;
		const onLoad = () => !destroyed && (loadedPhotos[key] = true);
		const onError = () => !destroyed && (erroredPhotos[key] = true);

		if (node.complete) {
			queueMicrotask(() => (destroyed ? null : node.naturalWidth > 0 ? onLoad() : onError()));
		} else {
			node.addEventListener('load', onLoad, { once: true });
			node.addEventListener('error', onError, { once: true });
		}

		return {
			destroy() {
				destroyed = true;
				node.removeEventListener('load', onLoad);
				node.removeEventListener('error', onError);
			}
		};
	}

	// [4] Scroll Reveal (sekali pakai + reduced-motion safe)
	$effect(() => {
		const root = sectionEl;
		if (typeof window === 'undefined' || !root || leaders.length === 0) return;

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mq.matches || typeof IntersectionObserver === 'undefined') {
			revealReady = false;
			return;
		}

		const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
		const vh = window.innerHeight || 900;
		for (const el of targets) {
			const id = el.dataset.reveal;
			if (id && el.getBoundingClientRect().top < vh * 0.96) revealedIds[id] = true;
		}

		revealReady = true;
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (!e.isIntersecting) continue;
					const id = (e.target as HTMLElement).dataset.reveal;
					if (id) revealedIds[id] = true;
					io.unobserve(e.target);
				}
			},
			{ threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
		);

		for (const el of targets) {
			if (el.dataset.reveal && !revealedIds[el.dataset.reveal]) io.observe(el);
		}

		const onMotion = (e: MediaQueryListEvent) => {
			if (!e.matches) return;
			revealReady = false;
			io.disconnect();
		};
		mq.addEventListener('change', onMotion);

		return () => {
			mq.removeEventListener('change', onMotion);
			io.disconnect();
		};
	});
</script>

<!-- [A] Potret 4:5 (Placeholder RF + Foto Asli + Corners) -->
{#snippet portrait(leader: LeaderCardView, featured: boolean)}
	{@const vacant = isVacant(leader)}
	{@const key = !vacant && leader.photoUrl ? `${leader.id}::${leader.photoUrl}` : ''}
	{@const showImg = Boolean(key && !erroredPhotos[key])}

	<div class={['leader-frame', featured && 'leader-frame--featured']}>
		<div class="leader-placeholder" aria-hidden="true">
			<svg class="leader-arcs" viewBox="0 0 240 300" fill="none" preserveAspectRatio="xMidYMid slice">
				<circle cx="120" cy="144" r="56" stroke="currentColor" stroke-width="0.9" />
				<circle cx="120" cy="144" r="90" stroke="currentColor" stroke-width="0.75" />
				<circle cx="120" cy="144" r="128" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 5" />
				<line x1="120" y1="0" x2="120" y2="300" stroke="currentColor" stroke-width="0.5" />
				<line x1="0" y1="144" x2="240" y2="144" stroke="currentColor" stroke-width="0.5" />
			</svg>
			<span class="leader-index">{leader.indexLabel}</span>
			<span class={['leader-monogram', featured && 'leader-monogram--featured', vacant && 'is-vacant']}>
				{vacant ? '—' : leader.initials}
			</span>
			<span class="leader-placeholder-label">{vacant ? 'Belum Terisi' : 'Foto Resmi'}</span>
		</div>

		{#if showImg && leader.photoUrl}
			{#key key}
				<img
					src={leader.photoUrl}
					alt={leader.photoAlt}
					width="400"
					height="500"
					loading="lazy"
					decoding="async"
					use:trackImageLoad={key}
					data-loaded={Boolean(loadedPhotos[key])}
					class="leader-photo"
				/>
			{/key}
		{/if}

		<span class="leader-corner leader-corner--tl" aria-hidden="true"></span>
		<span class="leader-corner leader-corner--tr" aria-hidden="true"></span>
		<span class="leader-corner leader-corner--bl" aria-hidden="true"></span>
		<span class="leader-corner leader-corner--br" aria-hidden="true"></span>
	</div>
{/snippet}

<!-- [B] Header Seksi -->
<section
	bind:this={sectionEl}
	id={sectionId}
	class="leader-section border-b border-border-subtle bg-section-bg"
	data-reveal-ready={revealReady}
>
	<div class="page-width px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
		<header class="max-w-2xl pb-6 sm:pb-8 lg:pb-10">
			<p class="section-index">{eyebrow}</p>
			<h2 class="mt-2">{title}</h2>
			<p class="meta mt-2.5 leading-relaxed">{description}</p>
		</header>

		{#if lead}
			{@const leadVacant = isVacant(lead)}
			<!-- [C] Hirarki 1: Pimpinan Utama (Horizontal di Mobile, Featured di Desktop) -->
			<article
				class="leader-lead-card leader-reveal grid grid-cols-[112px_minmax(0,1fr)] items-center gap-4 border-t border-border-subtle pt-6 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-end sm:gap-10 sm:pt-8 lg:grid-cols-[268px_minmax(0,1fr)] lg:gap-14"
				data-reveal={lead.id}
				data-revealed={revealedIds[lead.id] ?? false}
				style="--reveal-delay: 0ms"
			>
				{@render portrait(lead, true)}

				<div class="min-w-0 sm:pb-2">
					<span class="mb-2 block h-px w-6 bg-institutional-gold" aria-hidden="true"></span>
					<p class="leader-role">{lead.role}</p>
					<h3 class={['leader-name leader-name--lead mt-1.5 sm:mt-2', leadVacant && 'is-vacant']}>
						{leadVacant ? 'Posisi Belum Terisi' : lead.name}
					</h3>
					{#if !leadVacant && lead.grade.trim()}
						<p class="leader-grade mt-1.5 tabular-nums sm:mt-2">{lead.grade}</p>
					{/if}
					<div class="leader-lead-rule mt-4 sm:mt-6" aria-hidden="true">
						<span class="leader-baseline"></span>
					</div>
				</div>
			</article>

			<!-- [D] Hirarki 2: Tim Kerja Strategis (Grid 2x2 Mobile -> 4 Kolom Desktop) -->
			{#if team.length > 0}
				<div
					class={[
						'mt-7 grid gap-x-3.5 gap-y-6 border-t border-border-light pt-7 sm:mt-12 sm:gap-x-7 sm:gap-y-10 sm:border-t-0 sm:pt-0 lg:mt-14 lg:gap-x-8 lg:gap-y-12',
						teamGridClass
					]}
				>
					{#each team as leader, idx (leader.id)}
						{@const vacant = isVacant(leader)}
						<article
							class="leader-card leader-reveal min-w-0"
							data-reveal={leader.id}
							data-revealed={revealedIds[leader.id] ?? false}
							style="--reveal-delay: {Math.min((idx + 1) * 55, 275)}ms"
						>
							{@render portrait(leader, false)}

							<div class="leader-meta-block mt-2.5 border-t border-border-light pt-2.5 sm:mt-4 sm:pt-3.5">
								<span class="leader-baseline" aria-hidden="true"></span>
								<p class="leader-role">{leader.role}</p>
								<h3 class={['leader-name mt-1 sm:mt-1.5', vacant && 'is-vacant']}>
									{vacant ? 'Belum Terisi' : leader.name}
								</h3>
								{#if !vacant && leader.grade.trim()}
									<p class="leader-grade mt-0.5 tabular-nums sm:mt-1">{leader.grade}</p>
								{/if}
							</div>
						</article>
					{/each}
				</div>
			{/if}
		{:else}
			<p class="border-t border-border-light pt-6 text-sm text-ink-muted">{emptyMessage}</p>
		{/if}
	</div>
</section>

<style>
	/* Layout & Tipografi (element selector mengalahkan rule unlayered internal.css) */
	section.leader-section { scroll-margin-top: 9.25rem; }
	p.section-index { font-size: 0.75rem; font-weight: 650; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-gold-accessible); font-variant-numeric: tabular-nums; }
	p.leader-role { font-size: 0.6875rem; font-weight: 600; line-height: 1.4; letter-spacing: 0.055em; text-transform: uppercase; color: var(--color-gold-accessible); overflow-wrap: break-word; }
	h3.leader-name { font-size: 0.875rem; font-weight: 600; line-height: 1.35; letter-spacing: -0.015em; color: var(--color-ink-primary); overflow-wrap: break-word; transition: color var(--duration-fast) var(--ease-standard); }
	h3.leader-name--lead { font-size: clamp(1.125rem, 0.9rem + 1.1vw, 1.875rem); line-height: 1.25; letter-spacing: -0.025em; }
	h3.leader-name.is-vacant { color: var(--color-ink-muted); font-weight: 500; }
	p.leader-grade { font-size: 0.75rem; line-height: 1.45; color: var(--color-ink-muted); }

	/* Frame & Placeholder Editorial (token src/app.css agar aman High Contrast) */
	.leader-frame { position: relative; aspect-ratio: 4 / 5; width: 100%; overflow: hidden; border-radius: var(--radius-lg); border: 1px solid var(--color-border-subtle); background: linear-gradient(160deg, var(--color-surface-ice) 0%, var(--color-surface-soft) 100%); transition: border-color var(--duration-base) var(--ease-standard); }
	.leader-placeholder { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: var(--color-ink-primary); user-select: none; }
	.leader-arcs { position: absolute; inset: 0; width: 100%; height: 100%; color: var(--color-ink-primary); opacity: 0.08; transform-origin: center; transition: transform 600ms var(--ease-enter), opacity var(--duration-smooth) var(--ease-standard); }
	.leader-index { position: absolute; top: 0.55rem; left: 0.6rem; font-size: 0.625rem; font-weight: 600; letter-spacing: 0.14em; color: var(--color-ink-muted); font-variant-numeric: tabular-nums; }
	.leader-monogram { position: relative; font-size: clamp(1.625rem, 3vw, 2.75rem); font-weight: 600; letter-spacing: -0.04em; line-height: 1; opacity: 0.78; transition: transform var(--duration-smooth) var(--ease-enter), opacity var(--duration-base) var(--ease-standard); }
	.leader-monogram--featured { font-size: 1.75rem; }
	.leader-monogram.is-vacant { color: var(--color-ink-muted); opacity: 0.5; }
	.leader-placeholder-label { position: absolute; bottom: 0.6rem; left: 0.6rem; font-size: 0.5625rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--color-ink-muted); }

	/* Foto & Viewfinder Corners */
	.leader-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center top; opacity: 0; filter: saturate(0.92) contrast(1.02); transition: opacity var(--duration-smooth) var(--ease-enter), transform 520ms var(--ease-enter), filter 320ms var(--ease-standard); }
	.leader-photo[data-loaded='true'] { opacity: 1; }
	.leader-corner { position: absolute; width: 9px; height: 9px; border: 0 solid var(--color-institutional-gold); opacity: 0; pointer-events: none; transition: opacity var(--duration-base) var(--ease-standard), transform 260ms var(--ease-enter); }
	.leader-corner--tl { top: 7px; left: 7px; border-top-width: 2px; border-left-width: 2px; transform: translate(-3px, -3px); }
	.leader-corner--tr { top: 7px; right: 7px; border-top-width: 2px; border-right-width: 2px; transform: translate(3px, -3px); }
	.leader-corner--bl { bottom: 7px; left: 7px; border-bottom-width: 2px; border-left-width: 2px; transform: translate(-3px, 3px); }
	.leader-corner--br { bottom: 7px; right: 7px; border-bottom-width: 2px; border-right-width: 2px; transform: translate(3px, 3px); }

	/* Baseline Accent */
	.leader-meta-block { position: relative; }
	.leader-lead-rule { position: relative; height: 1px; max-width: 14rem; background: var(--color-border-light); }
	.leader-baseline { position: absolute; top: -1px; left: 0; width: 100%; height: 2px; background: var(--color-institutional-gold); transform: scaleX(0); transform-origin: left center; transition: transform 280ms var(--ease-enter); }
	.leader-lead-rule .leader-baseline { transform: scaleX(0.35); }

	/* Breakpoints */
	@media (max-width: 639px) {
		.leader-frame--featured .leader-placeholder-label { display: none; }
	}
	@media (min-width: 640px) {
		p.leader-role { font-size: 0.75rem; line-height: 1.5; letter-spacing: 0.08em; }
		h3.leader-name { font-size: 1rem; line-height: 1.4; }
		p.leader-grade { font-size: 0.8125rem; line-height: 1.5; }
		.leader-index { top: 0.875rem; left: 0.875rem; font-size: 0.75rem; }
		.leader-monogram--featured { font-size: clamp(2.5rem, 4vw, 3.5rem); }
		.leader-placeholder-label { bottom: 0.875rem; left: 0.875rem; font-size: 0.6875rem; letter-spacing: 0.14em; }
		.leader-lead-rule { max-width: 16rem; }
		.leader-corner { width: 12px; height: 12px; }
		.leader-corner--tl { top: 10px; left: 10px; }
		.leader-corner--tr { top: 10px; right: 10px; }
		.leader-corner--bl { bottom: 10px; left: 10px; }
		.leader-corner--br { bottom: 10px; right: 10px; }
	}
	@media (min-width: 1280px) {
		section.leader-section { scroll-margin-top: 10rem; }
	}

	/* Micro-Interaksi Hover (khusus pointer presisi) & Scroll Reveal */
	@media (hover: hover) {
		:is(.leader-lead-card, .leader-card):hover .leader-frame { border-color: var(--color-komdigi-royal); }
		:is(.leader-lead-card, .leader-card):hover .leader-photo { filter: saturate(1) contrast(1.03); transform: scale(1.035); }
		:is(.leader-lead-card, .leader-card):hover .leader-arcs { opacity: 0.14; transform: scale(1.045); }
		:is(.leader-lead-card, .leader-card):hover .leader-monogram:not(.is-vacant) { opacity: 1; transform: scale(1.04); }
		:is(.leader-lead-card, .leader-card):hover .leader-corner { opacity: 1; transform: translate(0, 0); }
		.leader-lead-card:hover .leader-lead-rule .leader-baseline,
		.leader-card:hover .leader-meta-block .leader-baseline { transform: scaleX(1); }
		:is(.leader-lead-card, .leader-card):hover h3.leader-name:not(.is-vacant) { color: var(--color-komdigi-royal); }
	}
	section.leader-section[data-reveal-ready='true'] .leader-reveal { opacity: 0; transform: translateY(14px); transition: opacity 420ms var(--ease-enter) var(--reveal-delay, 0ms), transform 420ms var(--ease-enter) var(--reveal-delay, 0ms); }
	section.leader-section[data-reveal-ready='true'] .leader-reveal[data-revealed='true'] { opacity: 1; transform: translateY(0); }
	@media print { .leader-reveal { opacity: 1 !important; transform: none !important; } }
</style>