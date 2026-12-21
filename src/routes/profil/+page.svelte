<script lang="ts">
	import '$lib/internal.css';
	import { untrack } from 'svelte';
	import { ArrowRight, ArrowUp, ChevronDown, ExternalLink, List, X } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import * as Accordion from '$lib/components/ui/accordion';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';
	import OrganizationSection from './OrganizationSection.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const profile = $derived(data.profile);

	// Peta seksi tunggal untuk nav inline, rail samping, & drawer mobile
	const navSections = [
		{ hash: '#tentang', num: '01', label: 'Tentang' },
		{ hash: '#kinerja', num: '02', label: 'Kinerja Publik' },
		{ hash: '#visi-misi', num: '03', label: 'Visi & Misi' },
		{ hash: '#tugas-fungsi', num: '04', label: 'Tugas & Fungsi' },
		{ hash: '#struktur-organisasi', num: '05', label: 'Struktur Organisasi' },
		{ hash: '#regulasi', num: '06', label: 'Dasar Hukum' }
	] as const;

	const totalSectionsLabel = String(navSections.length).padStart(2, '0');

	let activeSection = $state<string>(navSections[0].hash);
	let isDocked = $state(false);
	let readingProgress = $state(0);
	let sidePinned = $state(false);
	let mobileMenuOpen = $state(false);

	let inlineNavWrapEl = $state<HTMLElement | null>(null);
	let railEl = $state<HTMLElement | null>(null);
	let sideNavEl = $state<HTMLElement | null>(null);
	let sideToggleEl = $state<HTMLButtonElement | null>(null);
	let mobileDockEl = $state<HTMLElement | null>(null);
	let mobileToggleEl = $state<HTMLButtonElement | null>(null);

	let canScrollLeft = $state(false);
	let canScrollRight = $state(false);

	// Grup hukum tertinggi terbuka secara default (Progressive Disclosure).
	let openLegalGroups = $state<string[]>(
		untrack(() => (data.legalBasisGroups[0] ? [data.legalBasisGroups[0].id] : []))
	);

	// State turunan navigasi (indeks aktif & persentase baca)
	const activeIndex = $derived(
		Math.max(
			0,
			navSections.findIndex((item) => item.hash === activeSection)
		)
	);
	const activeNavItem = $derived(navSections[activeIndex] ?? navSections[0]);
	const readingPercent = $derived(Math.round(readingProgress * 100));

	// Layout grid KPI dinamis (6 metrik -> 2x3 di mobile, 3x2 di desktop).
	const metricsCount = $derived(profile.metrics.length);
	const kpiDesktopCols = $derived(
		metricsCount === 1 ? 1 : metricsCount === 2 ? 2 : metricsCount === 4 ? 4 : 3
	);
	const kpiGridClass = $derived(
		kpiDesktopCols === 1
			? 'grid-cols-1'
			: kpiDesktopCols === 2
				? 'grid-cols-2 gap-x-4 sm:gap-x-6 lg:gap-x-10'
				: kpiDesktopCols === 4
					? 'grid-cols-2 gap-x-4 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8'
					: 'grid-cols-2 gap-x-4 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-10'
	);

	function isExternalUrl(url: string | null): boolean {
		return Boolean(url && /^https?:\/\//i.test(url.trim()));
	}

	function getNavItemState(idx: number): 'active' | 'passed' | 'upcoming' {
		if (idx === activeIndex) return 'active';
		return idx < activeIndex ? 'passed' : 'upcoming';
	}

	function getNavbarOffset(): number {
		return window.matchMedia('(min-width: 1280px)').matches ? 78 : 68;
	}

	function updateRailScrollHints() {
		if (!railEl) return;
		canScrollLeft = railEl.scrollLeft > 4;
		canScrollRight = railEl.scrollLeft + railEl.clientWidth < railEl.scrollWidth - 4;
	}

	function handleNavSelect(hash: string) {
		activeSection = hash;
		mobileMenuOpen = false;
		// Lepas fokus pada rail non-sematan agar panel menutup halus setelah melompat ke seksi
		if (
			!sidePinned &&
			sideNavEl &&
			document.activeElement instanceof HTMLElement &&
			sideNavEl.contains(document.activeElement)
		) {
			document.activeElement.blur();
		}
	}

	function scrollToTop() {
		mobileMenuOpen = false;
		sidePinned = false;
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape') return;
		if (mobileMenuOpen) {
			mobileMenuOpen = false;
			mobileToggleEl?.focus();
		} else if (sidePinned) {
			sidePinned = false;
			sideToggleEl?.focus();
		}
	}

	// Scrollspy, deteksi docking nav samping/mobile, & progres baca (1 loop rAF)
	$effect(() => {
		if (typeof window === 'undefined') return;

		let rafId = 0;

		const updateScrollState = () => {
			rafId = 0;
			const navOffset = getNavbarOffset();
			const isDesktop = window.innerWidth >= 1024;
			const readingAnchor = navOffset + (isDesktop ? 96 : 136);

			if (isDesktop && mobileMenuOpen) {
				mobileMenuOpen = false;
			}

			// Aktifkan nav mengambang hanya ketika nav inline sudah terlewati
			const nextDocked = inlineNavWrapEl
				? inlineNavWrapEl.getBoundingClientRect().bottom <= navOffset + 2
				: window.scrollY > 240;

			if (!nextDocked) {
				isDocked = false;
				mobileMenuOpen = false;
				sidePinned = false;
			} else {
				isDocked = true;
			}

			// Tentukan seksi aktif (aman untuk seksi panjang & saat mencapai bawah halaman)
			let nextActive: string = navSections[0].hash;
			const nearBottom =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;

			if (nearBottom) {
				nextActive = navSections[navSections.length - 1].hash;
			} else {
				for (const item of navSections) {
					const el = document.getElementById(item.hash.slice(1));
					if (el && el.getBoundingClientRect().top <= readingAnchor) {
						nextActive = item.hash;
					}
				}
			}
			activeSection = nextActive;

			// Progres baca dari awal seksi 01 sampai akhir blok #sumber-data
			const firstSection = document.getElementById(navSections[0].hash.slice(1));
			const footerEl = document.getElementById('sumber-data');
			const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
			const startY = firstSection
				? Math.max(0, firstSection.getBoundingClientRect().top + window.scrollY - readingAnchor)
				: 0;
			const endY = footerEl
				? Math.min(
						maxScroll,
						footerEl.getBoundingClientRect().bottom + window.scrollY - window.innerHeight
					)
				: maxScroll;

			const rawProgress = endY > startY ? (window.scrollY - startY) / (endY - startY) : 1;
			readingProgress = Math.min(1, Math.max(0, rawProgress));
		};

		const scheduleUpdate = () => {
			if (!rafId) rafId = window.requestAnimationFrame(updateScrollState);
		};

		updateScrollState();
		window.addEventListener('scroll', scheduleUpdate, { passive: true });
		window.addEventListener('resize', scheduleUpdate, { passive: true });

		return () => {
			if (rafId) window.cancelAnimationFrame(rafId);
			window.removeEventListener('scroll', scheduleUpdate);
			window.removeEventListener('resize', scheduleUpdate);
		};
	});

	// Tutup dropdown mobile saat pengguna menekan area di luar bar
	$effect(() => {
		if (!mobileMenuOpen) return;

		const onPointerDown = (event: PointerEvent) => {
			const target = event.target;
			if (target instanceof Node && mobileDockEl && !mobileDockEl.contains(target)) {
				mobileMenuOpen = false;
			}
		};

		document.addEventListener('pointerdown', onPointerDown, true);
		return () => document.removeEventListener('pointerdown', onPointerDown, true);
	});

	// Affordance fade di tepi rail horizontal inline hanya ketika konten meluap.
	$effect(() => {
		const el = railEl;
		if (!el) return;

		updateRailScrollHints();
		const onScroll = () => updateRailScrollHints();
		el.addEventListener('scroll', onScroll, { passive: true });

		const ro = new ResizeObserver(() => updateRailScrollHints());
		ro.observe(el);

		return () => {
			el.removeEventListener('scroll', onScroll);
			ro.disconnect();
		};
	});
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<svelte:head>
	<title>Profil | {INSTITUTION_IDENTITY.shortName}</title>
	<meta
		name="description"
		content="Profil resmi, akuntabilitas kinerja, visi-misi, tugas dan fungsi, serta struktur pimpinan {INSTITUTION_IDENTITY.officialName}."
	/>
</svelte:head>

<div class="internal-page profile-page antialiased">
	<!-- HERO -->
	<header class="border-b border-border-subtle bg-white">
		<div class="page-width px-4 pt-6 pb-8 sm:px-6 sm:pt-8 sm:pb-10 lg:px-8 lg:pt-10 lg:pb-12">
			<nav aria-label="Jejak halaman" class="breadcrumb-nav">
				<a href="/">Beranda</a>
				<span aria-hidden="true">/</span>
				<span aria-current="page">Profil Instansi</span>
			</nav>

			<div class="split mt-4 lg:items-end">
				<div class="min-w-0">
					<div class="flex items-center gap-2.5">
						<span class="h-px w-6 shrink-0 bg-institutional-gold" aria-hidden="true"></span>
						<Badge class="text-gold-accessible">{profile.eyebrow}</Badge>
					</div>
				</div>

				<div class="measure">
					<h1 class="profile-hero-title">{profile.name}</h1>
					<p class="intro">{profile.parentAgency}</p>
				</div>
			</div>
		</div>
	</header>

	<!-- NAVIGASI INLINE (berpindah ke samping/ringkas setelah dilewati saat scroll) -->
	<div bind:this={inlineNavWrapEl} class="border-b border-border-subtle bg-white">
		<nav class="page-width relative px-4 sm:px-6 lg:px-8" aria-label="Navigasi bagian profil">
			<div
				bind:this={railEl}
				class="profile-rail flex snap-x gap-1 overflow-x-auto sm:gap-5 lg:gap-7"
				data-fade-left={canScrollLeft}
				data-fade-right={canScrollRight}
			>
				{#each navSections as item (item.hash)}
					{@const isActive = activeSection === item.hash}
					<a
						href={item.hash}
						aria-current={isActive ? 'location' : undefined}
						onclick={() => handleNavSelect(item.hash)}
						class="profile-rail-link inline-flex min-h-11 shrink-0 snap-start items-center gap-1.5 px-2.5 text-sm font-medium whitespace-nowrap sm:px-0"
						data-active={isActive}
					>
						<span class="profile-rail-num tabular-nums" aria-hidden="true">{item.num}</span>
						<span>{item.label}</span>
					</a>
				{/each}
			</div>
		</nav>
	</div>

	<!-- FLOATING SIDE NAVIGATION (Desktop >= 1024px, aktif setelah nav inline dilewati) -->
	<nav
		bind:this={sideNavEl}
		class="profile-side-nav"
		data-docked={isDocked}
		data-pinned={sidePinned}
		aria-label="Navigasi cepat bagian profil"
		aria-hidden={!isDocked}
	>
		<div class="side-nav-head">
			<div class="side-nav-meta">
				<span class="side-nav-eyebrow">Daftar Isi</span>
				<span class="side-nav-pct tabular-nums">
					{activeNavItem.num}/{totalSectionsLabel} · {readingPercent}%
				</span>
			</div>
			<button
				bind:this={sideToggleEl}
				type="button"
				class="side-nav-pin-btn"
				aria-expanded={sidePinned}
				aria-label={sidePinned ? 'Tutup sematan navigasi profil' : 'Sematkan navigasi samping profil'}
				title={sidePinned ? 'Tutup navigasi' : 'Sematkan navigasi'}
				onclick={() => (sidePinned = !sidePinned)}
			>
				{#if sidePinned}
					<X size={15} aria-hidden="true" />
				{:else}
					<List size={15} aria-hidden="true" />
				{/if}
			</button>
		</div>

		<div class="side-nav-list">
			<div class="side-nav-progress-track" aria-hidden="true">
				<span
					class="side-nav-progress-fill"
					style="transform: scaleY({readingProgress})"
				></span>
			</div>

			{#each navSections as item, idx (item.hash)}
				{@const itemState = getNavItemState(idx)}
				<a
					href={item.hash}
					class="side-nav-link"
					data-state={itemState}
					aria-current={itemState === 'active' ? 'location' : undefined}
					aria-label="{item.num} {item.label}"
					onclick={() => handleNavSelect(item.hash)}
				>
					<span class="side-nav-label">{item.label}</span>
					<span class="side-nav-num tabular-nums">
						<span class="side-nav-dot" aria-hidden="true"></span>
						<span>{item.num}</span>
					</span>
				</a>
			{/each}
		</div>

		<button
			type="button"
			class="side-nav-top-btn"
			aria-label="Kembali ke atas halaman"
			onclick={scrollToTop}
		>
			<span class="side-nav-label">Ke atas</span>
			<span class="side-nav-num" aria-hidden="true">
				<ArrowUp size={14} />
			</span>
		</button>
	</nav>

	<!-- FLOATING COMPACT DOCK (Mobile & Tablet < 1024px, aktif setelah nav inline dilewati) -->
	<div
		bind:this={mobileDockEl}
		class="profile-mobile-dock"
		data-docked={isDocked}
		aria-hidden={!isDocked}
	>
		<div class="mobile-dock-bar">
			<button
				bind:this={mobileToggleEl}
				type="button"
				class="mobile-dock-trigger"
				aria-expanded={mobileMenuOpen}
				aria-controls="profile-mobile-toc"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			>
				<span class="mobile-dock-count tabular-nums">
					{activeNavItem.num}/{totalSectionsLabel}
				</span>
				<span class="mobile-dock-current">{activeNavItem.label}</span>
				<span class="mobile-dock-chevron" data-open={mobileMenuOpen} aria-hidden="true">
					<ChevronDown size={16} />
				</span>
			</button>

			<span class="h-5 w-px shrink-0 bg-border-light" aria-hidden="true"></span>

			<button
				type="button"
				class="mobile-dock-top"
				aria-label="Kembali ke atas halaman"
				onclick={scrollToTop}
			>
				<ArrowUp size={16} aria-hidden="true" />
			</button>

			<span
				class="mobile-dock-progress"
				style="transform: scaleX({readingProgress})"
				aria-hidden="true"
			></span>
		</div>

		{#if mobileMenuOpen}
			<button
				type="button"
				class="mobile-dock-backdrop"
				aria-label="Tutup daftar isi"
				onclick={() => (mobileMenuOpen = false)}
			></button>

			<nav
				id="profile-mobile-toc"
				class="mobile-dock-menu"
				aria-label="Daftar bagian profil"
			>
				<div class="mobile-dock-menu-head">
					<span>Daftar Isi Profil</span>
					<span class="tabular-nums">{readingPercent}% dibaca</span>
				</div>

				<ul class="divide-y divide-border-light">
					{#each navSections as item, idx (item.hash)}
						{@const itemState = getNavItemState(idx)}
						<li>
							<a
								href={item.hash}
								class="mobile-dock-menu-link"
								data-state={itemState}
								aria-current={itemState === 'active' ? 'location' : undefined}
								onclick={() => handleNavSelect(item.hash)}
							>
								<span class="mobile-dock-menu-num tabular-nums">{item.num}</span>
								<span class="mobile-dock-menu-label">{item.label}</span>
								{#if itemState === 'active'}
									<span class="mobile-dock-menu-state">Sedang dibaca</span>
								{:else if itemState === 'passed'}
									<span class="mobile-dock-menu-state is-passed">Selesai</span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		{/if}
	</div>

	<!-- 01 / TENTANG -->
	<section id="tentang" class="profile-section bg-section-bg">
		<div class="page-width px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
			<div class="split">
				<header class="min-w-0 lg:sticky lg:top-[108px] lg:self-start xl:top-[116px]">
					<p class="profile-index">01 / Entitas</p>
					<h2 class="mt-2">Tentang {INSTITUTION_IDENTITY.shortName}</h2>
					<p class="meta mt-3 max-w-xs">
						Unit Pelaksana Teknis Pengendalian Frekuensi Wilayah {profile.territory.province ||
							'Riau'}
					</p>
				</header>

				<div class="min-w-0">
					<p class="measure text-base leading-[1.75] text-ink-body">
						{profile.about}
					</p>

					{#if data.hasTerritoryData}
						<dl
							class="mt-8 grid grid-cols-1 gap-6 border-t border-border-subtle pt-6 sm:grid-cols-2 sm:gap-8"
						>
							{#if profile.territory.coverage || profile.territory.areaKm2}
								<div class="min-w-0">
									<dt class="text-xs font-semibold tracking-[.1em] text-ink-muted uppercase">
										Cakupan Teritori
									</dt>
									{#if profile.territory.coverage}
										<dd class="mt-2 text-sm leading-relaxed font-semibold text-ink-primary">
											{profile.territory.coverage}
										</dd>
									{/if}
									{#if profile.territory.areaKm2}
										<dd class="meta mt-1 tabular-nums">
											Luas Wilayah Kerja: {profile.territory.areaKm2}
										</dd>
									{/if}
								</div>
							{/if}

							{#if profile.territory.infrastructure}
								<div
									class="min-w-0 border-t border-border-light pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8"
								>
									<dt class="text-xs font-semibold tracking-[.1em] text-ink-muted uppercase">
										Sarana SMFR Aktif
									</dt>
									<dd class="mt-2 text-sm leading-relaxed font-semibold text-ink-primary">
										{profile.territory.infrastructure}
									</dd>
								</div>
							{/if}
						</dl>
					{/if}
				</div>
			</div>
		</div>
	</section>

	<!-- 02 / KINERJA PUBLIK -->
	<section id="kinerja" class="profile-section border-y border-border-subtle bg-white">
		<div class="page-width px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
			<div class="flex flex-wrap items-end justify-between gap-4">
				<header class="min-w-0">
					<p class="profile-index">02 / Akuntabilitas</p>
					<h2 class="mt-2">Capaian Layanan & Integritas Publik</h2>
				</header>

				{#if data.performanceYear !== null}
					<a href="#sumber-data" class="action-link">
						LAKIP {data.performanceYear} Terverifikasi
					</a>
				{/if}
			</div>

			{#if profile.metrics.length > 0}
				<div class={['mt-8 grid border-y border-border-subtle', kpiGridClass]}>
					{#each profile.metrics as metric, idx (`${idx}-${metric.label}`)}
						{@const isLastMobileRow = idx >= metricsCount - (metricsCount % 2 === 0 ? 2 : 1)}
						{@const desktopRemainder = metricsCount % kpiDesktopCols}
						{@const isLastDesktopRow =
							idx >= metricsCount - (desktopRemainder === 0 ? kpiDesktopCols : desktopRemainder)}
						<div
							class={[
								'-mt-px flex min-w-0 flex-col justify-between gap-3 border-t-2 py-6',
								!isLastMobileRow && 'border-b border-b-border-light',
								isLastDesktopRow ? 'lg:border-b-0' : 'lg:border-b lg:border-b-border-light',
								metric.highlight ? 'border-t-institutional-gold' : 'border-t-transparent'
							]}
						>
							<p
								class="text-xs leading-snug font-semibold tracking-[.06em] text-ink-muted uppercase"
							>
								{metric.label}
							</p>
							<p
								class={[
									'profile-kpi-value tabular-nums',
									metric.highlight ? 'text-gold-accessible' : 'text-ink-primary'
								]}
							>
								{metric.value}
							</p>
							{#if metric.caption}
								<p class="meta leading-snug">{metric.caption}</p>
							{/if}
						</div>
					{/each}
				</div>
			{:else}
				<p class="mt-6 border-t border-border-light pt-6 text-sm text-ink-muted">
					Data capaian kinerja publik sedang dalam proses pembaruan.
				</p>
			{/if}
		</div>
	</section>

	<!-- 03 / VISI & MISI -->
	<section id="visi-misi" class="profile-section border-b border-border-subtle bg-section-bg">
		<div class="page-width px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
			<div class="split">
				<header class="min-w-0 lg:sticky lg:top-[108px] lg:self-start xl:top-[116px]">
					<p class="profile-index">03 / Arah Strategis</p>
					<h2 class="mt-2">Visi & Misi</h2>
					<p class="meta mt-3 max-w-xs">Selaras Renstra Ditjen Infrastruktur Digital</p>
				</header>

				<div class="min-w-0 space-y-10">
					<blockquote class="border-l-2 border-institutional-gold pl-5 sm:pl-6">
						<p class="text-xs font-semibold tracking-[.12em] text-gold-accessible uppercase">
							Visi
						</p>
						<p class="mt-2.5 text-lg leading-[1.6] font-medium text-ink-primary sm:text-xl">
							“{profile.vision}”
						</p>
					</blockquote>

					<div>
						<p class="mb-3 text-xs font-semibold tracking-[.12em] text-ink-primary uppercase">
							Misi Utama
						</p>
						{#if profile.missions.length > 0}
							<ol class="divide-y divide-border-light border-y border-border-light">
								{#each profile.missions as mission, idx (`${idx}-${mission}`)}
									<li class="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 py-4 sm:gap-4">
										<span
											class="pt-0.5 text-xs font-semibold tracking-[.08em] text-gold-accessible tabular-nums"
											aria-hidden="true"
										>
											{String(idx + 1).padStart(2, '0')}
										</span>
										<p class="text-sm leading-[1.7] text-ink-body sm:text-[0.9375rem]">
											{mission}
										</p>
									</li>
								{/each}
							</ol>
						{:else}
							<p class="border-t border-border-light pt-4 text-sm text-ink-muted">
								Daftar misi sedang dalam pembaruan.
							</p>
						{/if}
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- 04 / TUGAS & FUNGSI -->
	<section id="tugas-fungsi" class="profile-section border-b border-border-subtle bg-white">
		<div class="page-width px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
			<header class="max-w-2xl pb-8">
				<p class="profile-index">04 / Mandat Operasional</p>
				<h2 class="mt-2">
					{profile.functions.length > 0
						? `${profile.functions.length} Tugas & Fungsi Pokok`
						: 'Tugas & Fungsi Pokok'}
				</h2>
				<p class="meta mt-2.5">{data.functionsBasisNote}</p>
			</header>

			{#if profile.functions.length > 0}
				<div class="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-10">
					{#each profile.functions as item (item.code)}
						<article class="border-t border-border-subtle pt-5 pb-7">
							<span
								class="block text-xs font-semibold tracking-[.12em] text-gold-accessible tabular-nums"
							>
								{item.code}
							</span>
							<h3 class="profile-item-title mt-2.5">{item.title}</h3>
							<p class="mt-2 text-sm leading-[1.68] text-ink-body">{item.description}</p>
						</article>
					{/each}
				</div>
			{:else}
				<p class="border-t border-border-light pt-6 text-sm text-ink-muted">
					Daftar tugas dan fungsi pokok sedang dalam pembaruan.
				</p>
			{/if}
		</div>
	</section>

	<!-- 05 / STRUKTUR ORGANISASI -->
	<OrganizationSection
		title={profile.organization.title}
		description={profile.organization.description}
		leaders={data.leaderDirectory}
	/>

	<!-- 06 / DASAR HUKUM & REGULASI -->
	<section id="regulasi" class="profile-section border-b border-border-subtle bg-white">
		<div class="page-width px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
			<div class="split">
				<header class="min-w-0 lg:sticky lg:top-[108px] lg:self-start xl:top-[116px]">
					<p class="profile-index">06 / Landasan Yuridis</p>
					<h2 class="mt-2">Dasar Hukum & Regulasi</h2>
					<p class="meta mt-3 max-w-xs">
						Dikelompokkan berdasarkan hierarki peraturan perundang-undangan.
					</p>
				</header>

				<div class="min-w-0">
					{#if data.legalBasisGroups.length > 0}
						<Accordion.Root
							type="multiple"
							bind:value={openLegalGroups}
							class="w-full border-y border-border-subtle"
						>
							{#each data.legalBasisGroups as group (group.id)}
								<Accordion.Item value={group.id} class="border-border-light">
									<Accordion.Trigger
										class="min-h-11 py-4 text-left text-sm font-semibold text-ink-primary transition-colors duration-160 hover:text-komdigi-blue hover:no-underline"
									>
										<span class="flex items-baseline gap-2.5">
											<span>{group.label}</span>
											<span class="text-xs font-medium text-ink-muted tabular-nums">
												({group.items.length})
											</span>
										</span>
									</Accordion.Trigger>

									<Accordion.Content>
										<ul class="divide-y divide-border-light pb-2">
											{#each group.items as item (item.id)}
												<li class="py-3.5 first:pt-1">
													<p class="text-sm leading-[1.65] text-ink-body">{item.title}</p>
													{#if item.number || item.year || item.documentUrl}
														<div class="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
															{#if item.number || item.year}
																<span class="meta tabular-nums">
																	{[item.number, item.year ? `Tahun ${item.year}` : null]
																		.filter(Boolean)
																		.join(' · ')}
																</span>
															{/if}
															{#if item.documentUrl}
																{@const isExternal = isExternalUrl(item.documentUrl)}
																<a
																	href={item.documentUrl}
																	target={isExternal ? '_blank' : undefined}
																	rel={isExternal ? 'noopener noreferrer' : undefined}
																	class="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-komdigi-royal underline underline-offset-4 hover:text-komdigi-blue"
																>
																	Buka Dokumen
																	{#if isExternal}
																		<ExternalLink size={13} aria-hidden="true" />
																	{:else}
																		<ArrowRight size={13} aria-hidden="true" />
																	{/if}
																</a>
															{/if}
														</div>
													{/if}
												</li>
											{/each}
										</ul>
									</Accordion.Content>
								</Accordion.Item>
							{/each}
						</Accordion.Root>
					{:else if profile.legalBasis.length > 0}
						<ul class="divide-y divide-border-light border-y border-border-light">
							{#each profile.legalBasis as basis, idx (`${idx}-${basis}`)}
								<li class="py-3.5 text-sm leading-[1.65] text-ink-body">{basis}</li>
							{/each}
						</ul>
					{:else}
						<p class="border-t border-border-light pt-6 text-sm text-ink-muted">
							Daftar dasar hukum sedang dalam pembaruan.
						</p>
					{/if}
				</div>
			</div>
		</div>
	</section>

	<!-- TRANSPARANSI SUMBER DATA & CTA -->
	<div id="sumber-data" class="profile-section bg-section-bg">
		<div class="page-width px-4 pt-12 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
			<aside
				aria-labelledby="sumber-data-heading"
				class="rounded-xl bg-primary-navy p-6 text-white sm:p-8 lg:p-10"
			>
				<div class="grid gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-12">
					<div class="max-w-2xl">
						<Badge class="text-[#e5b558]">Transparansi Data Publik</Badge>

						<h2 id="sumber-data-heading" class="profile-footer-title mt-3">
							Akses Informasi Layanan Spektrum Frekuensi
						</h2>

						<p class="mt-3 text-sm leading-relaxed text-white/85">
							Diverifikasi berdasarkan dokumen
							<strong class="font-semibold text-white">{profile.dataSource.documentName}</strong>
							({profile.dataSource.publisher}{#if data.performanceYear !== null}, {data.performanceYear}{/if}).
						</p>

						{#if data.dataSourceUrl}
							{@const isExternal = isExternalUrl(data.dataSourceUrl)}
							<a
								href={data.dataSourceUrl}
								target={isExternal ? '_blank' : undefined}
								rel={isExternal ? 'noopener noreferrer' : undefined}
								class="profile-footer-link mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4 transition-colors duration-160"
							>
								{data.dataSourceLabel}
								{#if isExternal}
									<ExternalLink size={14} aria-hidden="true" />
								{:else}
									<ArrowRight size={14} aria-hidden="true" />
								{/if}
							</a>
						{/if}
					</div>

					<div class="lg:text-right">
						<Button
							href="/layanan"
							size="lg"
							class="profile-footer-cta w-full cursor-pointer bg-white px-6 text-sm font-semibold tracking-normal text-primary-navy normal-case shadow-none hover:bg-surface-ice sm:w-auto"
						>
							Lihat Layanan Publik
							<ArrowRight
								size={15}
								class="transition-transform duration-160 group-hover/button:translate-x-0.5 motion-reduce:transition-none"
								aria-hidden="true"
							/>
						</Button>
					</div>
				</div>
			</aside>
		</div>
	</div>
</div>

<style>
	/* Override unlayered padding .internal-page tanpa !important */
	.internal-page.profile-page {
		padding: 0;
		background: var(--color-section-bg);
	}

	.internal-page.profile-page .profile-hero-title {
		max-width: 22ch;
		margin-top: 0;
		font-size: clamp(1.875rem, 4.4vw, 3.125rem);
		line-height: 1.14;
		letter-spacing: -0.035em;
	}

	.internal-page.profile-page .profile-index {
		font-size: 0.75rem;
		font-weight: 650;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-gold-accessible);
		font-variant-numeric: tabular-nums;
	}

	.internal-page.profile-page .profile-kpi-value {
		font-size: clamp(1.625rem, 2.8vw, 2.25rem);
		font-weight: 650;
		line-height: 1.1;
		letter-spacing: -0.035em;
	}

	.internal-page.profile-page .profile-item-title {
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.45;
		color: var(--color-ink-primary);
	}

	.internal-page.profile-page .profile-footer-title {
		color: #ffffff;
		font-size: clamp(1.375rem, 2.4vw, 1.875rem);
		font-weight: 600;
		line-height: 1.25;
		letter-spacing: -0.025em;
	}

	/* Scroll margin presisi: mobile (+compact bar 48px), desktop tanpa bar atas */
	.internal-page.profile-page .profile-section,
	.internal-page.profile-page :global(#struktur-organisasi) {
		scroll-margin-top: 8.25rem;
	}

	@media (min-width: 1024px) {
		.internal-page.profile-page .profile-section,
		.internal-page.profile-page :global(#struktur-organisasi) {
			scroll-margin-top: 6rem;
		}
	}

	@media (min-width: 1280px) {
		.internal-page.profile-page .profile-section,
		.internal-page.profile-page :global(#struktur-organisasi) {
			scroll-margin-top: 6.625rem;
		}
	}

	/* Rail horizontal inline (posisi awal di bawah hero) */
	.profile-rail {
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
	}

	.profile-rail::-webkit-scrollbar {
		display: none;
	}

	.profile-rail[data-fade-right='true'] {
		-webkit-mask-image: linear-gradient(to right, black 0%, black 88%, transparent 100%);
		mask-image: linear-gradient(to right, black 0%, black 88%, transparent 100%);
	}

	.profile-rail[data-fade-left='true'][data-fade-right='false'] {
		-webkit-mask-image: linear-gradient(to right, transparent 0%, black 12%, black 100%);
		mask-image: linear-gradient(to right, transparent 0%, black 12%, black 100%);
	}

	.profile-rail[data-fade-left='true'][data-fade-right='true'] {
		-webkit-mask-image: linear-gradient(
			to right,
			transparent 0%,
			black 12%,
			black 88%,
			transparent 100%
		);
		mask-image: linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%);
	}

	.internal-page.profile-page .profile-rail-link {
		position: relative;
		color: var(--color-ink-muted);
		border-bottom: 2px solid transparent;
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard);
	}

	.profile-rail-num {
		font-size: 0.6875rem;
		font-weight: 600;
		color: var(--color-ink-muted);
		transition: color var(--duration-fast) var(--ease-standard);
	}

	.internal-page.profile-page .profile-rail-link:hover {
		color: var(--color-ink-primary);
	}

	.internal-page.profile-page .profile-rail-link[data-active='true'] {
		color: var(--color-ink-primary);
		font-weight: 600;
		border-bottom-color: var(--color-institutional-gold);
	}

	.internal-page.profile-page .profile-rail-link[data-active='true'] .profile-rail-num {
		color: var(--color-gold-accessible);
	}

	/* =====================================================================
	   Floating Side Navigation (Desktop >= 1024px)
	   Collapsed 46px saat 1024-1619px (anti-overlap), terbuka penuh >= 1620px
	   ===================================================================== */
	.profile-side-nav {
		position: fixed;
		right: 0.75rem;
		top: 50%;
		z-index: 30;
		display: none;
		flex-direction: column;
		width: 2.875rem;
		max-height: calc(100vh - 8rem);
		overflow: hidden;
		border-radius: var(--radius-lg);
		border: 1px solid var(--color-border-subtle);
		background: rgba(255, 255, 255, 0.96);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		box-shadow: 0 10px 30px -14px rgba(16, 47, 70, 0.18);
		opacity: 0;
		visibility: hidden;
		pointer-events: none;
		transform: translate3d(16px, -50%, 0);
		transition:
			opacity var(--duration-base) var(--ease-enter),
			transform var(--duration-base) var(--ease-enter),
			width 240ms var(--ease-enter),
			border-color var(--duration-fast) var(--ease-standard),
			box-shadow var(--duration-base) var(--ease-standard),
			visibility 0s linear var(--duration-base);
	}

	@media (min-width: 1024px) {
		.profile-side-nav {
			display: flex;
		}
	}

	.profile-side-nav[data-docked='true'] {
		opacity: 1;
		visibility: visible;
		pointer-events: auto;
		transform: translate3d(0, -50%, 0);
		transition:
			opacity var(--duration-base) var(--ease-enter),
			transform var(--duration-base) var(--ease-enter),
			width 240ms var(--ease-enter),
			border-color var(--duration-fast) var(--ease-standard),
			box-shadow var(--duration-base) var(--ease-standard),
			visibility 0s linear 0s;
	}

	.side-nav-head {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		border-bottom: 1px solid var(--color-border-light);
	}

	.side-nav-meta {
		display: flex;
		flex: 1;
		min-width: 0;
		flex-direction: column;
		align-items: flex-end;
		padding-left: 0.875rem;
		white-space: nowrap;
		opacity: 0;
		transform: translateX(6px);
		pointer-events: none;
		transition:
			opacity 160ms var(--ease-standard),
			transform 200ms var(--ease-enter);
	}

	.side-nav-eyebrow {
		font-size: 0.625rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-gold-accessible);
		line-height: 1.25;
	}

	.side-nav-pct {
		font-size: 0.6875rem;
		font-weight: 500;
		color: var(--color-ink-muted);
		line-height: 1.3;
	}

	.side-nav-pin-btn {
		display: inline-flex;
		flex-shrink: 0;
		width: 2.75rem;
		height: 2.625rem;
		align-items: center;
		justify-content: center;
		color: var(--color-ink-primary);
		cursor: pointer;
		transition:
			background-color var(--duration-fast) var(--ease-standard),
			color var(--duration-fast) var(--ease-standard);
	}

	.side-nav-pin-btn:hover {
		background: var(--color-surface-ice);
		color: var(--color-komdigi-royal);
	}

	.side-nav-list {
		position: relative;
		display: flex;
		flex-direction: column;
		overflow-y: auto;
		padding: 0.25rem 0;
	}

	.side-nav-progress-track {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		width: 2px;
		background: var(--color-border-light);
		pointer-events: none;
	}

	.side-nav-progress-fill {
		display: block;
		width: 100%;
		height: 100%;
		background: var(--color-institutional-gold);
		transform-origin: top center;
	}

	.internal-page.profile-page .side-nav-link {
		position: relative;
		display: flex;
		height: 2.375rem;
		align-items: center;
		justify-content: flex-end;
		gap: 0.375rem;
		color: var(--color-ink-muted);
		transition:
			background-color var(--duration-fast) var(--ease-standard),
			color var(--duration-fast) var(--ease-standard);
	}

	.internal-page.profile-page .side-nav-link:hover {
		background: var(--color-surface-soft);
		color: var(--color-ink-primary);
	}

	.internal-page.profile-page .side-nav-link[data-state='passed'] {
		color: var(--color-ink-body);
	}

	.internal-page.profile-page .side-nav-link[data-state='active'] {
		background: var(--color-surface-ice);
		color: var(--color-ink-primary);
		font-weight: 600;
	}

	.side-nav-label {
		flex: 1;
		min-width: 0;
		padding-left: 0.875rem;
		text-align: right;
		font-size: 0.78125rem;
		white-space: nowrap;
		opacity: 0;
		transform: translateX(6px);
		pointer-events: none;
		transition:
			opacity 160ms var(--ease-standard),
			transform 200ms var(--ease-enter);
	}

	/* Kolom kanan tetap 44px sehingga angka 01-06 tidak bergeser saat panel melebar */
	.side-nav-num {
		position: relative;
		display: inline-flex;
		flex-shrink: 0;
		width: 2.75rem;
		height: 100%;
		align-items: center;
		justify-content: center;
		font-size: 0.6875rem;
		font-weight: 600;
		letter-spacing: 0.04em;
	}

	.side-nav-dot {
		position: absolute;
		right: 0;
		width: 3px;
		height: 0;
		border-radius: 2px 0 0 2px;
		background: var(--color-institutional-gold);
		opacity: 0;
		transition:
			height 180ms var(--ease-enter),
			opacity 160ms var(--ease-standard);
	}

	.side-nav-link[data-state='active'] .side-nav-num {
		color: var(--color-gold-accessible);
		font-weight: 700;
	}

	.side-nav-link[data-state='active'] .side-nav-dot {
		height: 1.25rem;
		opacity: 1;
	}

	.side-nav-top-btn {
		display: flex;
		height: 2.5rem;
		align-items: center;
		justify-content: flex-end;
		gap: 0.375rem;
		border-top: 1px solid var(--color-border-light);
		color: var(--color-ink-muted);
		cursor: pointer;
		transition:
			background-color var(--duration-fast) var(--ease-standard),
			color var(--duration-fast) var(--ease-standard);
	}

	.side-nav-top-btn:hover {
		background: var(--color-surface-ice);
		color: var(--color-ink-primary);
	}

	/* Ekspansi panel saat pinned, focus keyboard, atau hover pointer presisi */
	.profile-side-nav[data-pinned='true'],
	.profile-side-nav:focus-within {
		width: 14rem;
		border-color: var(--color-komdigi-royal);
		box-shadow: 0 18px 42px -18px rgba(16, 47, 70, 0.28);
	}

	.profile-side-nav[data-pinned='true'] :is(.side-nav-meta, .side-nav-label),
	.profile-side-nav:focus-within :is(.side-nav-meta, .side-nav-label) {
		opacity: 1;
		transform: translateX(0);
	}

	@media (hover: hover) and (pointer: fine) {
		.profile-side-nav:hover {
			width: 14rem;
			border-color: var(--color-komdigi-royal);
			box-shadow: 0 18px 42px -18px rgba(16, 47, 70, 0.28);
		}

		.profile-side-nav:hover :is(.side-nav-meta, .side-nav-label) {
			opacity: 1;
			transform: translateX(0);
		}
	}

	/* Layar sangat lebar: label selalu terbuka di luar container 1200px */
	@media (min-width: 1620px) {
		.profile-side-nav,
		.profile-side-nav[data-pinned='true'],
		.profile-side-nav:focus-within,
		.profile-side-nav:hover {
			width: 12.5rem;
			border-color: var(--color-border-subtle);
			box-shadow: 0 8px 26px -14px rgba(16, 47, 70, 0.14);
		}

		.profile-side-nav .side-nav-head {
			padding: 0.625rem 0.875rem 0.625rem 0;
		}

		.profile-side-nav .side-nav-pin-btn {
			display: none;
		}

		.profile-side-nav :is(.side-nav-meta, .side-nav-label) {
			opacity: 1;
			transform: translateX(0);
		}
	}

	/* =====================================================================
	   Floating Compact Bar & Dropdown (Mobile & Tablet < 1024px)
	   ===================================================================== */
	.profile-mobile-dock {
		position: fixed;
		top: 68px;
		left: 0;
		right: 0;
		z-index: 30;
		opacity: 0;
		visibility: hidden;
		pointer-events: none;
		transform: translate3d(0, -10px, 0);
		transition:
			opacity var(--duration-base) var(--ease-enter),
			transform var(--duration-base) var(--ease-enter),
			visibility 0s linear var(--duration-base);
	}

	@media (min-width: 1024px) {
		.profile-mobile-dock {
			display: none;
		}
	}

	.profile-mobile-dock[data-docked='true'] {
		opacity: 1;
		visibility: visible;
		pointer-events: auto;
		transform: translate3d(0, 0, 0);
		transition:
			opacity var(--duration-base) var(--ease-enter),
			transform var(--duration-base) var(--ease-enter),
			visibility 0s linear 0s;
	}

	.mobile-dock-bar {
		position: relative;
		z-index: 2;
		display: flex;
		align-items: center;
		min-height: 3rem;
		border-bottom: 1px solid var(--color-border-subtle);
		background: rgba(255, 255, 255, 0.96);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		box-shadow: 0 6px 18px -12px rgba(16, 47, 70, 0.22);
	}

	.mobile-dock-trigger {
		display: flex;
		flex: 1;
		min-width: 0;
		min-height: 3rem;
		align-items: center;
		gap: 0.625rem;
		padding: 0 0.75rem 0 1rem;
		text-align: left;
		cursor: pointer;
	}

	.mobile-dock-count {
		flex-shrink: 0;
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		color: var(--color-gold-accessible);
	}

	.mobile-dock-current {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-ink-primary);
	}

	.mobile-dock-chevron {
		display: inline-flex;
		flex-shrink: 0;
		color: var(--color-ink-muted);
		transition: transform 200ms var(--ease-enter);
	}

	.mobile-dock-chevron[data-open='true'] {
		transform: rotate(180deg);
	}

	.mobile-dock-top {
		display: inline-flex;
		flex-shrink: 0;
		width: 3rem;
		min-height: 3rem;
		align-items: center;
		justify-content: center;
		color: var(--color-ink-primary);
		cursor: pointer;
	}

	.mobile-dock-progress {
		position: absolute;
		right: 0;
		bottom: -1px;
		left: 0;
		height: 2px;
		background: var(--color-institutional-gold);
		transform-origin: left center;
		pointer-events: none;
	}

	.mobile-dock-backdrop {
		position: fixed;
		inset: 0;
		top: 116px;
		z-index: 1;
		background: rgba(16, 47, 70, 0.24);
		cursor: pointer;
	}

	.mobile-dock-menu {
		position: relative;
		z-index: 2;
		max-height: calc(100vh - 8.5rem);
		overflow-y: auto;
		border-bottom: 1px solid var(--color-border-subtle);
		background: #ffffff;
		box-shadow: 0 20px 36px -18px rgba(16, 47, 70, 0.3);
	}

	.mobile-dock-menu-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.625rem 1rem;
		border-bottom: 1px solid var(--color-border-light);
		background: var(--color-section-bg);
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--color-ink-muted);
	}

	.internal-page.profile-page .mobile-dock-menu-link {
		display: flex;
		min-height: 3rem;
		align-items: center;
		gap: 0.75rem;
		padding: 0.5rem 1rem;
		color: var(--color-ink-muted);
		border-left: 3px solid transparent;
	}

	.internal-page.profile-page .mobile-dock-menu-link[data-state='passed'] {
		color: var(--color-ink-body);
	}

	.internal-page.profile-page .mobile-dock-menu-link[data-state='active'] {
		background: var(--color-surface-ice);
		color: var(--color-ink-primary);
		font-weight: 600;
		border-left-color: var(--color-institutional-gold);
	}

	.mobile-dock-menu-num {
		flex-shrink: 0;
		font-size: 0.75rem;
		font-weight: 700;
		color: var(--color-ink-muted);
	}

	.mobile-dock-menu-link[data-state='active'] .mobile-dock-menu-num {
		color: var(--color-gold-accessible);
	}

	.mobile-dock-menu-label {
		flex: 1;
		min-width: 0;
		font-size: 0.875rem;
	}

	.mobile-dock-menu-state {
		flex-shrink: 0;
		font-size: 0.6875rem;
		font-weight: 600;
		color: var(--color-gold-accessible);
	}

	.mobile-dock-menu-state.is-passed {
		color: var(--color-ink-muted);
		font-weight: 500;
	}

	/* Focus rings inset agar tidak terpotong oleh overflow panel */
	:is(
			.side-nav-pin-btn,
			.side-nav-link,
			.side-nav-top-btn,
			.mobile-dock-trigger,
			.mobile-dock-top,
			.mobile-dock-menu-link
		):focus-visible {
		outline: 2px solid var(--color-komdigi-royal);
		outline-offset: -2px;
	}

	/* Kontras link & focus ring tinggi di atas latar navy footer */
	.internal-page.profile-page .profile-footer-link {
		color: #e5b558;
	}

	.internal-page.profile-page .profile-footer-link:hover {
		color: #ffffff;
	}

	.internal-page.profile-page .profile-footer-link:focus-visible,
	.internal-page.profile-page :global(.profile-footer-cta:focus-visible) {
		outline: 2px solid #ffffff;
		outline-offset: 3px;
	}

	@media (prefers-reduced-motion: reduce) {
		.profile-side-nav,
		.profile-mobile-dock,
		.side-nav-meta,
		.side-nav-label,
		.side-nav-dot,
		.mobile-dock-chevron {
			transition: none !important;
		}
	}

	@media print {
		.profile-side-nav,
		.profile-mobile-dock {
			display: none !important;
		}
	}
</style>