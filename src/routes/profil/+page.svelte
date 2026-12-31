<script lang="ts">
	// 01. DEPENDENCIES & MEDIA SLOTS
	import '$lib/internal.css';
	import { untrack } from 'svelte';
	import { ArrowRight, ExternalLink } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import * as Accordion from '$lib/components/ui/accordion';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';
	import { getLocalAsset } from '$lib/mappers/asset-registry';
	import OrganizationSection from './OrganizationSection.svelte';
	import type { PageProps } from './$types';

	// Ganti URL di sini bila ingin memakai foto CDN eksternal lain.
	const EDITORIAL_MEDIA = {
		hero: {
			src: getLocalAsset('role-main-visual'),
			alt: 'Gedung Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru',
			ratio: '24:10',
			w: 1942,
			h: 809
		},
		about: {
			src: 'https://postel.go.id/uploads/pages/20260807173032-DSC04990.JPG',
			alt: 'Konsultasi standar layanan pengawasan telekomunikasi DJID',
			ratio: '4:3',
			w: 1600,
			h: 900
		},
		vision: {
			src: 'https://www.postel.go.id/uploads/pages/20241009154629-k3.jpg',
			alt: 'Pelatihan keselamatan ketinggian petugas monitoring spektrum',
			ratio: '21:9',
			w: 1600,
			h: 900
		},
		functions: {
			src: 'https://www.postel.go.id/uploads/pages/20241217123938-p9.jpg',
			alt: 'Penertiban perangkat telekomunikasi oleh Balmon Pekanbaru',
			ratio: '16:9',
			w: 1600,
			h: 900
		}
	} as const;

	type MediaKey = keyof typeof EDITORIAL_MEDIA;

	// 02. PROPS, STATE & DERIVED METRICS
	let { data }: PageProps = $props();
	const profile = $derived(data.profile);

	let failedMedia = $state<Partial<Record<MediaKey, boolean>>>({});
	let openLegal = $state<string[]>(
		untrack(() =>
			data.legalBasisGroups[0] ? [data.legalBasisGroups[0].id] : []
		)
	);

	const featuredMetric = $derived(
		profile.metrics.find((m) => m.highlight) ?? profile.metrics[0] ?? null
	);
	const otherMetrics = $derived(
		featuredMetric
			? profile.metrics.filter((m) => m !== featuredMetric)
			: []
	);
	const isExternal = (url: string | null) =>
		Boolean(url && /^https?:\/\//i.test(url.trim()));
</script>

<svelte:head>
	<title>Profil | {INSTITUTION_IDENTITY.shortName}</title>
	<meta
		name="description"
		content="Profil resmi, akuntabilitas kinerja, visi-misi, tugas-fungsi, serta struktur pimpinan {INSTITUTION_IDENTITY.officialName}."
	/>
</svelte:head>

{#snippet mediaFrame(key: MediaKey, cls: string, eager = false)}
	{@const item = EDITORIAL_MEDIA[key]}
	{@const ok = Boolean(item.src) && !failedMedia[key]}
	<figure
		class={[
			'relative w-full overflow-hidden rounded-2xl',
			'border border-border-subtle bg-surface-ice',
			cls
		]}
	>
		{#if ok}
			<img
				src={item.src}
				alt={item.alt}
				width={item.w}
				height={item.h}
				loading={eager ? 'eager' : 'lazy'}
				fetchpriority={eager ? 'high' : undefined}
				decoding="async"
				onerror={() => (failedMedia[key] = true)}
				class="media-zoom size-full object-cover object-center"
			/>
		{:else}
			<div
				class="grid size-full place-items-center bg-surface-soft p-6 text-center"
				role="img"
				aria-label={item.alt}
			>
				<div class="space-y-1 text-ink-muted">
					<p class="text-xs font-semibold text-primary-navy">
						Visual belum tersedia
					</p>
					<p class="text-xs tabular-nums">{item.ratio}</p>
				</div>
			</div>
		{/if}
	</figure>
{/snippet}

<div class="internal-page profile-page antialiased">
	<!-- 03. OPENING HERO & PANORAMA -->
	<header id="top" class="bg-background pt-6 pb-10 sm:pt-8 sm:pb-12">
		<div class="mx-auto max-w-[1280px] space-y-5 px-4 sm:px-6 lg:px-8">
			<nav aria-label="Jejak halaman" class="breadcrumb-nav">
				<a href="/">Beranda</a>
				<span aria-hidden="true">/</span>
				<span aria-current="page">Profil Instansi</span>
			</nav>

			<div class="max-w-4xl space-y-3.5">
				<div class="flex items-center gap-2.5">
					<span
						class="h-0.5 w-6 shrink-0 rounded-full bg-institutional-gold"
						aria-hidden="true"
					></span>
					<Badge class="text-gold-accessible">{profile.eyebrow}</Badge>
				</div>
				<h1 class="profile-hero-title">{profile.name}</h1>
				<p class="max-w-prose text-sm leading-relaxed text-ink-body sm:text-base">
					{profile.parentAgency}
				</p>
			</div>

			{@render mediaFrame(
				'hero',
				'aspect-[16/10] sm:aspect-[24/10] sm:max-h-[460px]',
				true
			)}
		</div>
	</header>

	<!-- 04. CHAPTER 01 / TENTANG -->
	<section
		id="tentang"
		class="profile-section border-y border-border-subtle bg-section-bg"
	>
		<div
			class="mx-auto max-w-[1280px] space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
		>
			<div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
				<div class="min-w-0 space-y-3.5 lg:col-span-6">
					<p class="chapter-kicker">01 / Entitas</p>
					<h2 class="chapter-title">
						Tentang {INSTITUTION_IDENTITY.shortName}
					</h2>
					<p class="text-sm font-semibold text-komdigi-royal sm:text-base">
						Unit Pelaksana Teknis Pengendalian Frekuensi Wilayah
						{profile.territory.province || 'Riau'}
					</p>
					<p class="max-w-[60ch] text-sm leading-[1.75] text-ink-body sm:text-base">
						{profile.about}
					</p>
				</div>

				<div class="min-w-0 lg:col-span-6">
					{@render mediaFrame('about', 'aspect-[4/3]')}
				</div>
			</div>

			{#if data.hasTerritoryData}
				<dl
					class="grid grid-cols-1 gap-6 border-t border-border-subtle pt-8 md:grid-cols-3 md:gap-8"
				>
					{#if profile.territory.coverage}
						<div class="space-y-1">
							<dt class="text-xs font-semibold tracking-[0.06em] text-ink-muted uppercase">
								Cakupan Teritori
							</dt>
							<dd class="text-base font-bold text-primary-navy tabular-nums sm:text-lg">
								{profile.territory.coverage}
							</dd>
						</div>
					{/if}
					{#if profile.territory.areaKm2}
						<div class="space-y-1">
							<dt class="text-xs font-semibold tracking-[0.06em] text-ink-muted uppercase">
								Luas Wilayah Kerja
							</dt>
							<dd class="text-base font-bold text-primary-navy tabular-nums sm:text-lg">
								{profile.territory.areaKm2}
							</dd>
						</div>
					{/if}
					{#if profile.territory.infrastructure}
						<div class="space-y-1">
							<dt class="text-xs font-semibold tracking-[0.06em] text-ink-muted uppercase">
								Sarana SMFR Aktif
							</dt>
							<dd class="text-sm leading-relaxed font-semibold text-primary-navy">
								{profile.territory.infrastructure}
							</dd>
						</div>
					{/if}
				</dl>
			{/if}
		</div>
	</section>

	<!-- 05. CHAPTER 02 / KINERJA PUBLIK (DARK IMPACT WALL) -->
	<section
		id="kinerja"
		class="profile-section dark-stage bg-linear-to-b from-[#071F33] to-primary-navy text-white"
	>
		<div
			class="mx-auto max-w-[1280px] space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
		>
			<div
				class="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6"
			>
				<div class="space-y-2">
					<p class="chapter-kicker is-gold">02 / Akuntabilitas</p>
					<h2 class="chapter-title">Capaian Layanan &amp; Integritas Publik</h2>
				</div>
				{#if data.performanceYear !== null}
					<a
						href="#sumber-data"
						class="gold-link inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline"
					>
						LAKIP {data.performanceYear} Terverifikasi ↓
					</a>
				{/if}
			</div>

			{#if featuredMetric}
				<div class="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
					<div
						class="flex flex-col justify-between gap-6 rounded-2xl border border-[#F1C972]/35 bg-white/[0.06] p-6 sm:p-8 lg:col-span-5"
					>
						<p class="text-xs font-semibold tracking-[0.08em] text-[#F1C972] uppercase">
							{featuredMetric.label}
						</p>
						<p class="kpi-hero font-bold text-[#F1C972] tabular-nums">
							{featuredMetric.value}
						</p>
						{#if featuredMetric.caption}
							<p class="dark-muted text-sm">{featuredMetric.caption}</p>
						{/if}
					</div>

					<div class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7">
						{#each otherMetrics as metric, i (`${i}-${metric.label}`)}
							<div
								class={[
									'space-y-1 border-t border-white/15 pt-4',
									otherMetrics.length % 2 === 1 && i === otherMetrics.length - 1
										? 'sm:col-span-2'
										: ''
								]}
							>
								<p class="kpi-num font-bold text-white tabular-nums">
									{metric.value}
								</p>
								<p class="text-sm font-semibold text-white">{metric.label}</p>
								{#if metric.caption}
									<p class="dark-muted text-xs">{metric.caption}</p>
								{/if}
							</div>
						{/each}
					</div>
				</div>
			{:else}
				<p class="dark-muted text-sm">
					Data capaian kinerja publik sedang dalam proses pembaruan.
				</p>
			{/if}

			{#if data.slaChart}
				<div
					class="space-y-4 rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:p-6"
				>
					<div class="flex flex-wrap items-center justify-between gap-2">
						<p class="dark-muted text-xs font-semibold tracking-[0.06em] uppercase">
							{data.slaChart.eyebrow} · {data.slaChart.title} ·
							{data.slaChart.year}
						</p>
						<p class="text-xs font-semibold text-[#F1C972] tabular-nums">
							{data.slaChart.averageAvailability}
						</p>
					</div>
					<svg
						viewBox="0 0 700 180"
						preserveAspectRatio="none"
						class="h-28 w-full sm:h-32"
						role="img"
						aria-label={`Tren ${data.slaChart.title} ${data.slaChart.year}: ${data.slaChart.averageAvailability}`}
					>
						<path d={data.slaChart.areaPath} fill="#58C7F4" fill-opacity="0.16" />
						<path
							d={data.slaChart.linePath}
							fill="none"
							stroke="#58C7F4"
							stroke-width="2.5"
						/>
					</svg>
					<div
						class="dark-muted flex justify-between gap-1 overflow-x-auto text-xs tabular-nums"
					>
						{#each data.slaChart.months as month (month)}
							<span>{month}</span>
						{/each}
					</div>
				</div>
			{/if}
		</div>
	</section>

	<!-- 06. CHAPTER 03 / VISI & MISI -->
	<section id="visi-misi" class="profile-section bg-background">
		<div
			class="mx-auto max-w-[1280px] space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:space-y-12 lg:px-8 lg:py-20"
		>
			{@render mediaFrame(
				'vision',
				'aspect-[16/9] sm:aspect-[21/9] sm:max-h-[340px]'
			)}

			<blockquote
				class="max-w-4xl space-y-4 border-l-4 border-institutional-gold pl-5 sm:pl-8"
			>
				<p class="chapter-kicker">03 / Arah Strategis · Visi</p>
				<p class="vision-quote font-bold text-balance text-primary-navy">
					“{profile.vision}”
				</p>
				<footer class="text-xs font-medium text-ink-muted">
					Selaras Renstra Ditjen Infrastruktur Digital
				</footer>
			</blockquote>

			{#if profile.missions.length > 0}
				<ol class="divide-y divide-border-subtle border-y border-border-subtle">
					{#each profile.missions as mission, idx (`${idx}-${mission}`)}
						<li
							class="grid grid-cols-[2.75rem_minmax(0,1fr)] items-baseline gap-4 py-5 sm:py-6"
						>
							<span class="row-num text-komdigi-blue tabular-nums">
								{String(idx + 1).padStart(2, '0')}
							</span>
							<p class="text-sm leading-[1.7] text-primary-navy sm:text-base">
								{mission}
							</p>
						</li>
					{/each}
				</ol>
			{/if}
		</div>
	</section>

	<!-- 07. CHAPTER 04 / TUGAS & FUNGSI -->
	<section
		id="tugas-fungsi"
		class="profile-section border-t border-border-subtle bg-section-bg"
	>
		<div
			class="mx-auto max-w-[1280px] space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
		>
			<div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
				<div class="min-w-0 space-y-3.5 lg:col-span-7">
					<p class="chapter-kicker">04 / Mandat Operasional</p>
					<h2 class="chapter-title">
						{profile.functions.length > 0
							? `${profile.functions.length} Tugas & Fungsi Pokok`
							: 'Tugas & Fungsi Pokok'}
					</h2>
					<p
						class="inline-flex rounded-full border border-border-subtle bg-surface-soft px-3.5 py-1.5 text-xs font-semibold text-komdigi-link"
					>
						{data.functionsBasisNote}
					</p>
				</div>
				<div class="min-w-0 lg:col-span-5">
					{@render mediaFrame('functions', 'aspect-video')}
				</div>
			</div>

			{#if profile.functions.length > 0}
				<div
					class="grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2 lg:grid-cols-3"
				>
					{#each profile.functions as item (item.code)}
						<article
							class="group space-y-1.5 border-t border-border-subtle pt-4 transition-colors duration-160 hover:border-komdigi-blue/50"
						>
							<span
								class="text-xs font-semibold tracking-[0.08em] text-ink-muted tabular-nums transition-colors group-hover:text-komdigi-blue"
							>
								{item.code}
							</span>
							<h3 class="fn-title">{item.title}</h3>
							<p class="text-sm leading-[1.65] text-ink-body">
								{item.description}
							</p>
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

	<!-- 08. CHAPTER 05 / HEROIC LEADERSHIP ROSTER -->
	<OrganizationSection
		title={profile.organization.title}
		description={profile.organization.description}
		leaders={data.leaderDirectory}
		functions={profile.functions}
	/>

	<!-- 09. CHAPTER 06 / DASAR HUKUM -->
	<section id="regulasi" class="profile-section bg-background">
		<div
			class="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8 lg:py-20"
		>
			<header
				class="space-y-3 lg:sticky lg:top-24 lg:col-span-4 xl:top-28"
			>
				<p class="chapter-kicker">06 / Landasan Yuridis</p>
				<h2 class="chapter-title">Dasar Hukum &amp; Regulasi</h2>
				<p class="max-w-xs text-sm leading-relaxed text-ink-body">
					Dikelompokkan berdasarkan hierarki peraturan perundang-undangan.
				</p>
				{#if data.legalBasisGroups.length > 0}
					<p
						class="inline-flex rounded-full bg-surface-soft px-3.5 py-1.5 text-xs font-semibold text-komdigi-link tabular-nums"
					>
						{profile.legalBasis.length} Regulasi ·
						{data.legalBasisGroups.length} Tingkat Hierarki
					</p>
				{/if}
			</header>

			<div class="min-w-0 lg:col-span-8">
				{#if data.legalBasisGroups.length > 0}
					<Accordion.Root
						type="multiple"
						bind:value={openLegal}
						class="w-full border-y border-border-subtle"
					>
						{#each data.legalBasisGroups as group (group.id)}
							<Accordion.Item value={group.id} class="border-border-light">
								<Accordion.Trigger
									class="min-h-12 py-4 text-left text-sm font-bold text-primary-navy transition-colors hover:text-komdigi-blue hover:no-underline sm:text-base"
								>
									<span class="flex items-baseline gap-2">
										<span>{group.label}</span>
										<span class="text-xs font-medium text-ink-muted tabular-nums">
											({group.items.length})
										</span>
									</span>
								</Accordion.Trigger>
								<Accordion.Content>
									<ul class="space-y-3 pb-3">
										{#each group.items as item (item.id)}
											<li
												class="space-y-1 rounded-lg border border-border-subtle bg-section-bg p-4"
											>
												{#if item.number || item.year}
													<p
														class="text-xs font-semibold text-komdigi-link tabular-nums"
													>
														{[
															item.number,
															item.year ? `Tahun ${item.year}` : null
														]
															.filter(Boolean)
															.join(' · ')}
													</p>
												{/if}
												<p class="text-sm leading-relaxed text-primary-navy">
													{item.title}
												</p>
												{#if item.documentUrl}
													{@const ext = isExternal(item.documentUrl)}
													<a
														href={item.documentUrl}
														target={ext ? '_blank' : undefined}
														rel={ext ? 'noopener noreferrer' : undefined}
														class="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-komdigi-royal underline underline-offset-4 hover:text-komdigi-blue"
													>
														<span>Buka Dokumen</span>
														{#if ext}
															<ExternalLink size={13} aria-hidden="true" />
														{:else}
															<ArrowRight size={13} aria-hidden="true" />
														{/if}
													</a>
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
							<li class="py-3.5 text-sm text-ink-body">{basis}</li>
						{/each}
					</ul>
				{:else}
					<p class="border-t border-border-light pt-6 text-sm text-ink-muted">
						Daftar dasar hukum sedang dalam pembaruan.
					</p>
				{/if}
			</div>
		</div>
	</section>

	<!-- 10. TRANSPARANSI SUMBER DATA & CTA -->
	<div id="sumber-data" class="profile-section border-t border-border-subtle bg-section-bg">
		<div class="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
			<aside
				aria-labelledby="sumber-data-heading"
				class="dark-stage flex flex-col justify-between gap-8 rounded-2xl bg-primary-navy p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:p-12"
			>
				<div class="max-w-2xl space-y-3">
					<p class="chapter-kicker is-gold">Transparansi Data Publik</p>
					<h2 id="sumber-data-heading" class="chapter-title">
						Akses Informasi Layanan Spektrum Frekuensi
					</h2>
					<p class="dark-muted text-sm leading-relaxed">
						Diverifikasi berdasarkan dokumen
						<strong class="font-semibold text-white">
							{profile.dataSource.documentName}
						</strong>
						({profile.dataSource.publisher}{#if data.performanceYear !== null},
							{data.performanceYear}{/if}).
					</p>
					{#if data.dataSourceUrl}
						{@const ext = isExternal(data.dataSourceUrl)}
						<a
							href={data.dataSourceUrl}
							target={ext ? '_blank' : undefined}
							rel={ext ? 'noopener noreferrer' : undefined}
							class="gold-link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline underline-offset-4"
						>
							<span>{data.dataSourceLabel}</span>
							{#if ext}
								<ExternalLink size={14} aria-hidden="true" />
							{:else}
								<ArrowRight size={14} aria-hidden="true" />
							{/if}
						</a>
					{/if}
				</div>

				<Button
					href="/layanan"
					size="lg"
					class="min-h-12 w-full shrink-0 rounded-full bg-white px-7 text-sm font-semibold text-primary-navy normal-case shadow-none hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-fit"
				>
					<span>Lihat Layanan Publik</span>
					<ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
				</Button>
			</aside>
		</div>
	</div>
</div>

<style>
	/* Reset unlayered padding internal.css & kunci kontras dark-stage */
	.internal-page.profile-page {
		padding: 0;
		background: var(--color-background);
	}
	.internal-page.profile-page .profile-hero-title {
		max-width: 22ch;
		margin-top: 0;
		font-size: clamp(1.9rem, 4.8vw, 4rem);
		line-height: 1.06;
		letter-spacing: -0.04em;
		color: var(--color-primary-navy);
	}
	.internal-page.profile-page .chapter-kicker {
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--color-komdigi-link);
		font-variant-numeric: tabular-nums;
	}
	.internal-page.profile-page .chapter-kicker.is-gold {
		color: #f1c972;
	}
	.internal-page.profile-page .chapter-title {
		font-size: clamp(1.5rem, 3.2vw, 2.25rem);
		font-weight: 700;
		line-height: 1.15;
		letter-spacing: -0.03em;
		color: var(--color-primary-navy);
	}
	.internal-page.profile-page .fn-title {
		font-size: 1rem;
		font-weight: 700;
		line-height: 1.35;
		color: var(--color-primary-navy);
	}
	.internal-page.profile-page .dark-stage :is(h2, h3) {
		color: #fff;
	}
	.internal-page.profile-page .dark-stage .dark-muted {
		color: #cbd8e3;
	}
	.internal-page.profile-page .dark-stage a.gold-link {
		color: #f1c972;
	}
	.internal-page.profile-page .dark-stage a.gold-link:hover {
		color: #fff;
	}
	.kpi-hero {
		font-size: clamp(2.75rem, 5.4vw, 4.75rem);
		line-height: 1.02;
		letter-spacing: -0.04em;
	}
	.kpi-num {
		font-size: clamp(1.75rem, 3.2vw, 2.65rem);
		line-height: 1.1;
		letter-spacing: -0.03em;
	}
	.vision-quote {
		font-size: clamp(1.25rem, 2.8vw, 2rem);
		line-height: 1.28;
		letter-spacing: -0.025em;
	}
	.row-num {
		font-size: clamp(1.5rem, 2.6vw, 2.125rem);
		font-weight: 300;
		line-height: 1.1;
	}

	/* Scroll margin presisi di bawah navbar global (68/78px) */
	.internal-page.profile-page .profile-section,
	.internal-page.profile-page :global(#struktur-organisasi) {
		scroll-margin-top: 5.5rem;
	}
	@media (min-width: 1280px) {
		.internal-page.profile-page .profile-section,
		.internal-page.profile-page :global(#struktur-organisasi) {
			scroll-margin-top: 6rem;
		}
	}

	.media-zoom {
		transition: transform 500ms var(--ease-enter);
	}
	@media (hover: hover) {
		figure:hover .media-zoom {
			transform: scale(1.015);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.media-zoom {
			transition: none !important;
			transform: none !important;
		}
	}
</style>