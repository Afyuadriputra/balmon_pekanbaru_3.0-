<script lang="ts">
	import '$lib/internal.css';
	import { untrack } from 'svelte';
	import { ArrowRight, ExternalLink } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import * as Accordion from '$lib/components/ui/accordion';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';
	import OrganizationSection from './OrganizationSection.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const profile = $derived(data.profile);

	const navSections = [
		{ hash: '#tentang', label: 'Tentang' },
		{ hash: '#kinerja', label: 'Kinerja Publik' },
		{ hash: '#visi-misi', label: 'Visi & Misi' },
		{ hash: '#tugas-fungsi', label: 'Tugas & Fungsi' },
		{ hash: '#struktur-organisasi', label: 'Struktur Organisasi' },
		{ hash: '#regulasi', label: 'Dasar Hukum' }
	] as const;

	let activeSection = $state<string>(navSections[0].hash);
	let railEl = $state<HTMLElement | null>(null);
	let canScrollLeft = $state(false);
	let canScrollRight = $state(false);

	// Grup hukum tertinggi terbuka secara default (Progressive Disclosure).
	let openLegalGroups = $state<string[]>(
		untrack(() => (data.legalBasisGroups[0] ? [data.legalBasisGroups[0].id] : []))
	);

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

	function updateRailScrollHints() {
		if (!railEl) return;
		canScrollLeft = railEl.scrollLeft > 4;
		canScrollRight = railEl.scrollLeft + railEl.clientWidth < railEl.scrollWidth - 4;
	}

	// Scrollspy aktif untuk menandai bagian yang sedang dibaca.
	$effect(() => {
		if (typeof IntersectionObserver === 'undefined') return;

		const sectionIds = navSections.map((item) => item.hash.slice(1));
		const elements = sectionIds
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
				if (visible[0]) {
					activeSection = `#${visible[0].target.id}`;
				}
			},
			{
				rootMargin: '-150px 0px -58% 0px',
				threshold: 0
			}
		);

		for (const el of elements) {
			observer.observe(el);
		}

		return () => observer.disconnect();
	});

	// Affordance fade di tepi rail horizontal hanya ketika konten meluap.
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

	<!-- STICKY SUB-NAVIGATION -->
	<nav
		class="profile-subnav border-b border-border-subtle bg-white"
		aria-label="Navigasi bagian profil"
	>
		<div class="page-width relative px-4 sm:px-6 lg:px-8">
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
						onclick={() => (activeSection = item.hash)}
						class="profile-rail-link inline-flex min-h-11 shrink-0 snap-start items-center px-2.5 text-sm font-medium whitespace-nowrap sm:px-0"
						data-active={isActive}
					>
						{item.label}
					</a>
				{/each}
			</div>
		</div>
	</nav>

	<!-- 01 / TENTANG -->
	<section id="tentang" class="profile-section bg-section-bg">
		<div class="page-width px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
			<div class="split">
				<header class="min-w-0 lg:sticky lg:top-[156px] lg:self-start">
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
				<header class="min-w-0 lg:sticky lg:top-[156px] lg:self-start">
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
				<header class="min-w-0 lg:sticky lg:top-[156px] lg:self-start">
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

	/* Sticky jump-bar tepat di bawah Navbar global (68px < 1280px, 78px >= 1280px) */
	.internal-page.profile-page .profile-subnav {
		position: sticky;
		top: 68px;
		z-index: 20;
	}

	.internal-page.profile-page .profile-section {
		scroll-margin-top: 9.25rem;
	}

	@media (min-width: 1280px) {
		.internal-page.profile-page .profile-subnav {
			top: 78px;
		}
		.internal-page.profile-page .profile-section {
			scroll-margin-top: 10rem;
		}
	}

	/* Rail horizontal tanpa scrollbar & dengan edge-fade saat overflow */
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

	.internal-page.profile-page .profile-rail-link:hover {
		color: var(--color-ink-primary);
	}

	.internal-page.profile-page .profile-rail-link[data-active='true'] {
		color: var(--color-ink-primary);
		font-weight: 600;
		border-bottom-color: var(--color-institutional-gold);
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
</style>