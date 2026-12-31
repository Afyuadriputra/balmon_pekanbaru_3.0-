<script lang="ts">
	// 01. DEPENDENCIES & GENERATED CDN ASSETS (GEN-L01..L06)
	import '$lib/internal.css';
	import { untrack } from 'svelte';
	import {
		ArrowRight,
		ArrowUp,
		BadgeCheck,
		BookOpen,
		ChevronDown,
		ClipboardCheck,
		ExternalLink,
		FileText,
		ImageOff,
		MessagesSquare,
		MessageSquareWarning,
		ScanSearch,
		Search,
		ShieldCheck,
		X
	} from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';
	import type { OfficialServiceCategory } from '$lib/types/services';
	import type { PageProps } from './$types';

	const SERVICE_MEDIA = {
		hero: {
			src: '/images/services/hero-service-hub.webp',
			alt:
				'Ilustrasi komik 2D Si Juki menyambut pengunjung di pusat ' +
				'pelayanan publik dan ruang pemantauan spektrum frekuensi ' +
				'radio Balmon Kelas I Pekanbaru',
			label: '24:10'
		},
		pengukuran: {
			src: '/images/services/field-spectrum-measurement.webp',
			alt:
				'Ilustrasi komik 2D Si Juki mengoperasikan spectrum ' +
				'analyzer portabel dan antena pengarah bersama teknisi ' +
				'lapangan di Riau',
			label: '2.4:1'
		},
		sertifikasi: {
			src: '/images/services/device-certification-lab.webp',
			alt:
				'Ilustrasi komik 2D Si Juki memeriksa perangkat ' +
				'transceiver nirkabel, modul radio, dan probe uji di ' +
				'laboratorium sertifikasi',
			label: '4:3'
		},
		konsultasi: {
			src: '/images/services/spectrum-consultation.webp',
			alt:
				'Ilustrasi komik 2D Si Juki berkonsultasi mengenai ' +
				'perencanaan frekuensi radio bersama spesialis teknis di ' +
				'ruang layanan',
			label: '4:3'
		},
		perizinan: {
			src: '/images/services/isr-elicensing-desk.webp',
			alt:
				'Ilustrasi komik 2D Si Juki mengakses layanan perizinan ' +
				'stasiun radio digital melalui laptop di meja kerja',
			label: '3:2'
		},
		faq: {
			src: '/images/services/repeater-interference-diagram.webp',
			alt:
				'Infografik komik 2D Si Juki menjelaskan perbedaan ' +
				'menara seluler resmi dengan gelombang biru teratur ' +
				'melawan penguat sinyal tanpa izin yang memancarkan ' +
				'interferensi merah',
			label: '16:9'
		}
	} as const;

	type MediaKey = keyof typeof SERVICE_MEDIA;

	const serviceIcons = {
		ruler: ScanSearch,
		radio: BadgeCheck,
		'message-circle': MessagesSquare,
		'file-text': FileText
	} as const;

	const shortLabels: Record<string, string> = {
		pengukuran: 'Pengukuran',
		sertifikasi: 'Sertifikasi',
		konsultasi: 'Konsultasi',
		perizinan: 'Perizinan ISR'
	};

	const sectionTags: Record<string, string> = {
		pengukuran: 'Layanan Teknis',
		sertifikasi: 'Standardisasi',
		konsultasi: 'Bimbingan Teknis',
		perizinan: 'e-Licensing'
	};

	const portalMeta: Record<
		OfficialServiceCategory,
		{ label: string; icon: typeof BookOpen }
	> = {
		panduan: { label: 'Panduan', icon: BookOpen },
		perizinan: { label: 'Perizinan', icon: FileText },
		pembayaran: { label: 'Pembayaran', icon: ClipboardCheck },
		pengaduan: { label: 'Pengaduan', icon: MessageSquareWarning },
		nelayan: { label: 'Nelayan', icon: ShieldCheck }
	};

	const portalOrder: readonly OfficialServiceCategory[] = [
		'panduan',
		'perizinan',
		'pembayaran',
		'pengaduan',
		'nelayan'
	];

	// 02. DATA, STATE & DERIVED VALUES
	let { data }: PageProps = $props();

	const sortActive = (list: typeof data.services) =>
		[...list]
			.filter((s) => s.active)
			.sort((a, b) => a.homeOrder - b.homeOrder);

	const services = $derived(sortActive(data.services));
	const officialPortals = $derived(
		data.officialPortals.filter((p) => isSafeHttpUrl(p.url))
	);

	let activeHash = $state(
		untrack(() => {
			const first = sortActive(data.services)[0];
			return first?.slug ? `#${first.slug}` : '#portal-resmi';
		})
	);
	let sideDocked = $state(false);
	let progress = $state(0);
	let heroNavEl = $state<HTMLElement | null>(null);
	let portalCategory = $state<OfficialServiceCategory | 'all'>('all');
	let portalQuery = $state('');
	let openFaqKey = $state<string | null>(
		untrack(() => data.faq[0]?.question ?? null)
	);
	let failedMedia = $state<Partial<Record<MediaKey, boolean>>>({});

	const navItems = $derived([
		...services.map((s) => ({
			hash: `#${s.slug}`,
			label: shortLabels[s.slug] ?? s.title
		})),
		{ hash: '#portal-resmi', label: 'Portal Resmi' },
		{ hash: '#faq', label: 'FAQ' }
	]);

	const activeIdx = $derived(
		Math.max(
			0,
			navItems.findIndex((item) => item.hash === activeHash)
		)
	);

	const portalFilters = $derived([
		{ id: 'all' as const, label: 'Semua', count: officialPortals.length },
		...portalOrder
			.map((id) => ({
				id,
				label: portalMeta[id].label,
				count: officialPortals.filter((p) => p.category === id).length
			}))
			.filter((g) => g.count > 0)
	]);

	const filteredPortals = $derived.by(() => {
		const q = portalQuery.trim().toLowerCase();
		return officialPortals.filter((p) => {
			if (portalCategory !== 'all' && p.category !== portalCategory) {
				return false;
			}
			if (!q) return true;
			const catLabel = portalMeta[p.category]?.label.toLowerCase() ?? '';
			return (
				p.title.toLowerCase().includes(q) ||
				catLabel.includes(q) ||
				getHostname(p.url).toLowerCase().includes(q)
			);
		});
	});

	const portalSourceUrl = $derived(
		officialPortals.find((p) => isSafeHttpUrl(p.sourceUrl))?.sourceUrl ??
			null
	);

	// 03. HELPERS (URL, FAQ TOKENIZER, MEDIA & CTA)
	function isSafeHttpUrl(raw?: string | null): boolean {
		return Boolean(raw && /^https?:\/\/\S+$/i.test(raw.trim()));
	}

	function getHostname(url: string): string {
		try {
			return new URL(url).hostname.replace(/^www\./, '');
		} catch {
			return url;
		}
	}

	function formatUrlLabel(url: string): string {
		try {
			const parsed = new URL(url);
			const host = parsed.hostname.replace(/^www\./, '');
			const path =
				parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '');
			return `${host}${path}`;
		} catch {
			return url;
		}
	}

	function getMediaKey(slug: string): MediaKey | null {
		if (slug in SERVICE_MEDIA) return slug as MediaKey;
		return null;
	}

	function getServiceIcon(iconKey: string) {
		return serviceIcons[iconKey as keyof typeof serviceIcons] ?? FileText;
	}

	function getEcosystemPortals(service: (typeof services)[number]) {
		const priority = [
			'panduan',
			'billing',
			'telsus',
			'maritim',
			'iar-ikrap',
			'serena'
		];
		return officialPortals
			.filter(
				(p) => p.url !== service.officialUrl && p.category !== 'pengaduan'
			)
			.sort((a, b) => {
				const ai = priority.indexOf(a.id);
				const bi = priority.indexOf(b.id);
				return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
			});
	}

	function getServiceMeta(service: (typeof services)[number]): string {
		const parts: string[] = [];
		if (service.requirements?.length) {
			parts.push(`${service.requirements.length} syarat`);
		}
		if (service.steps?.length) {
			parts.push(`${service.steps.length} langkah`);
		}
		if (service.slug === 'konsultasi' && service.officialUrl) {
			parts.push('WhatsApp');
		} else if (service.slug === 'perizinan') {
			const eco = getEcosystemPortals(service).length;
			parts.push('Portal resmi');
			if (eco > 0) parts.push(`${eco} tautan`);
		} else if (service.officialUrl) {
			parts.push('Portal resmi');
		}
		return parts.join(' · ') || 'Panduan layanan';
	}

	function getServiceCtaLabel(service: (typeof services)[number]): string {
		if (service.slug === 'konsultasi') return 'Hubungi via WhatsApp';
		if (service.slug === 'perizinan') return 'Buka Portal ISR';
		if (service.slug === 'sertifikasi') return 'Buka Portal Sertifikasi';
		return 'Buka tautan layanan';
	}

	function parseAnswerSegments(
		text: string
	): Array<{ type: 'text' | 'link'; value: string }> {
		const pattern = /https?:\/\/[^\s]+/g;
		const segments: Array<{ type: 'text' | 'link'; value: string }> = [];
		let last = 0;

		for (const match of text.matchAll(pattern)) {
			const start = match.index ?? 0;
			if (start > last) {
				segments.push({ type: 'text', value: text.slice(last, start) });
			}
			const raw = match[0];
			const clean = raw.replace(/[.,;:!?)]+$/, '');
			const trail = raw.slice(clean.length);
			segments.push({
				type: isSafeHttpUrl(clean) ? 'link' : 'text',
				value: clean
			});
			if (trail) segments.push({ type: 'text', value: trail });
			last = start + raw.length;
		}
		if (last < text.length) {
			segments.push({ type: 'text', value: text.slice(last) });
		}
		return segments;
	}

	function resetPortalFilters() {
		portalCategory = 'all';
		portalQuery = '';
	}

	function scrollToTop() {
		const reduced = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		).matches;
		window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
	}

	// 04. SCROLLSPY & SIDE-RAIL DOCKING (1 LOOP rAF)
	$effect(() => {
		if (typeof window === 'undefined') return;
		const items = navItems;
		if (items.length === 0) return;

		let raf = 0;
		const update = () => {
			raf = 0;
			const navH = window.matchMedia('(min-width: 1280px)').matches
				? 78
				: 68;
			const anchor = navH + 112;
			const rect = heroNavEl?.getBoundingClientRect();
			sideDocked = rect ? rect.bottom <= navH : window.scrollY > 420;

			const maxScroll = Math.max(
				0,
				document.documentElement.scrollHeight - window.innerHeight
			);
			progress =
				maxScroll > 0
					? Math.min(1, Math.max(0, window.scrollY / maxScroll))
					: 1;

			if (window.scrollY >= maxScroll - 48) {
				activeHash = items[items.length - 1].hash;
				return;
			}
			let current = items[0].hash;
			for (const item of items) {
				const el = document.getElementById(item.hash.slice(1));
				if (el && el.getBoundingClientRect().top <= anchor) {
					current = item.hash;
				}
			}
			activeHash = current;
		};

		const onScroll = () => (raf ||= requestAnimationFrame(update));
		update();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		return () => {
			if (raf) cancelAnimationFrame(raf);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});
</script>

<svelte:head>
	<title>Layanan Publik | {INSTITUTION_IDENTITY.shortName}</title>
	<meta
		name="description"
		content="Katalog layanan, panduan, portal perizinan ISR, pembayaran, layanan radio nelayan, dan pengaduan gangguan {INSTITUTION_IDENTITY.shortName}."
	/>
</svelte:head>

{#snippet mediaFrame(key: MediaKey, cls: string, eager = false)}
	{@const media = SERVICE_MEDIA[key]}
	{@const ok = !failedMedia[key]}
	<div
		class={[
			'relative w-full overflow-hidden rounded-2xl',
			'border border-border-subtle bg-surface-ice',
			cls
		]}
	>
		{#if ok}
			<img
				src={media.src}
				alt={media.alt}
				loading={eager ? 'eager' : 'lazy'}
				fetchpriority={eager ? 'high' : undefined}
				decoding="async"
				onerror={() => (failedMedia[key] = true)}
				class="svc-photo size-full object-cover object-center"
			/>
		{:else}
			<div
				class="flex size-full flex-col items-center justify-center gap-2 bg-surface-soft p-6 text-center text-ink-muted"
				role="img"
				aria-label={media.alt}
			>
				<ImageOff
					size={24}
					strokeWidth={1.75}
					class="text-komdigi-blue"
					aria-hidden="true"
				/>
				<span class="text-xs font-semibold text-primary-navy">
					Ilustrasi belum tersedia
				</span>
				<span class="text-xs tabular-nums">{media.label}</span>
			</div>
		{/if}
	</div>
{/snippet}

<div class="internal-page services-page antialiased">
	<!-- [A] HERO + NON-STICKY INLINE JUMP ROW -->
	<header class="border-b border-border-subtle bg-background pt-6 sm:pt-8 lg:pt-10">
		<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
			<nav aria-label="Jejak halaman" class="breadcrumb-nav">
				<a href="/">Beranda</a>
				<span aria-hidden="true">/</span>
				<span aria-current="page">Layanan Publik</span>
			</nav>

			<div
				class="mt-4 mb-7 grid grid-cols-1 gap-6 lg:mb-8 lg:grid-cols-12 lg:items-end lg:gap-8"
			>
				<div class="min-w-0 lg:col-span-8">
					<p class="svc-kicker flex items-center gap-2.5">
						<span
							class="h-0.5 w-6 shrink-0 rounded-full bg-institutional-gold"
							aria-hidden="true"
						></span>
						<span>Layanan Publik Resmi</span>
					</p>
					<h1 class="svc-hero-title mt-3">
						Pengelolaan &amp; Pengawasan Spektrum
					</h1>
					<p
						class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base"
					>
						Pilih layanan teknis, persyaratan dokumen, atau akses langsung
						portal perizinan resmi Kementerian Komunikasi dan Digital di
						Provinsi Riau.
					</p>
				</div>

				<div
					class="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:justify-end"
				>
					<a
						href="#portal-resmi"
						class="svc-btn-press group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-komdigi-navy-mid px-6 text-xs font-semibold text-white transition-colors duration-160 hover:bg-primary-navy"
					>
						<span>Portal Resmi ({officialPortals.length})</span>
						<ArrowRight
							size={15}
							strokeWidth={1.75}
							class="transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none"
							aria-hidden="true"
						/>
					</a>
					<a
						href="/layanan/pengaduan-gangguan"
						class="svc-btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-alert-red bg-background px-5 text-xs font-semibold text-alert-red transition-colors duration-160 hover:bg-alert-red/[0.06]"
					>
						<MessageSquareWarning size={15} strokeWidth={1.75} aria-hidden="true" />
						<span>Pengaduan Gangguan</span>
					</a>
				</div>
			</div>

			<figure class="mb-6 sm:mb-8">
				{@render mediaFrame(
					'hero',
					'aspect-[16/10] sm:aspect-[24/10]',
					true
				)}
			</figure>

			<!-- Baris tautan lompat non-sticky -->
			<nav
				bind:this={heroNavEl}
				aria-label="Navigasi bagian layanan"
				class="svc-rail flex items-center gap-5 overflow-x-auto border-t border-border-subtle py-1 sm:gap-7"
			>
				{#each navItems as item (item.hash)}
					<a
						href={item.hash}
						onclick={() => (activeHash = item.hash)}
						class="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold whitespace-nowrap text-ink-body transition-colors hover:text-komdigi-blue"
					>
						{item.label}
					</a>
				{/each}
			</nav>
		</div>
	</header>

	<!-- [B] MINI SIDE NAVIGATION (desktop lg+: strip tipis diam -> melebar saat hover/fokus) -->
	<nav
		aria-label="Navigasi cepat bagian layanan"
		data-docked={sideDocked}
		inert={!sideDocked}
		class="svc-side-nav"
	>
		<span class="side-track" aria-hidden="true">
			<span
				class="side-fill"
				style={`transform: scaleY(${progress})`}
			></span>
		</span>

		<div class="side-list">
			{#each navItems as item, idx (item.hash)}
				{@const state =
					idx === activeIdx ? 'active' : idx < activeIdx ? 'passed' : 'next'}
				<a
					href={item.hash}
					data-state={state}
					aria-current={state === 'active' ? 'location' : undefined}
					aria-label={`${String(idx + 1).padStart(2, '0')} ${item.label}`}
					onclick={() => (activeHash = item.hash)}
					class="side-link"
				>
					<span class="side-label">{item.label}</span>
					<span class="side-tick-wrap" aria-hidden="true">
						<span class="side-tick"></span>
					</span>
				</a>
			{/each}
		</div>

		<button
			type="button"
			onclick={scrollToTop}
			aria-label="Kembali ke atas halaman"
			class="side-top-btn"
		>
			<span class="side-label">Ke atas</span>
			<span class="side-tick-wrap" aria-hidden="true">
				<ArrowUp size={13} strokeWidth={2} />
			</span>
		</button>
	</nav>

	<!-- [C] 01 / KATALOG 4 LAYANAN (ICON ONLY — ZERO DUPLICATE PHOTOS) -->
	<section
		aria-labelledby="katalog-title"
		class="border-b border-border-subtle bg-section-bg"
	>
		<div
			class="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
		>
			<header class="mb-6 sm:mb-8">
				<p class="svc-kicker tabular-nums">01 / Katalog</p>
				<h2 id="katalog-title" class="svc-title mt-1">
					Pilih Kebutuhan Layanan
				</h2>
			</header>

			{#if services.length > 0}
				<div
					class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
				>
					{#each services as service, idx (service.slug)}
						{@const Icon = getServiceIcon(service.icon)}
						<a href={`#${service.slug}`} class="svc-card group">
							<div class="flex items-center justify-between gap-3">
								<span
									class="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-soft text-komdigi-blue transition-colors duration-160 group-hover:bg-komdigi-blue group-hover:text-white"
									aria-hidden="true"
								>
									<Icon size={19} strokeWidth={1.75} />
								</span>
								<span
									class="text-xs font-semibold tracking-[0.08em] text-ink-muted tabular-nums"
								>
									{String(idx + 1).padStart(2, '0')}
								</span>
							</div>

							<div class="mt-4 min-w-0 flex-1">
								<h3 class="svc-card-title">{service.title}</h3>
								<p class="mt-1.5 text-sm leading-relaxed text-ink-body">
									{service.summary}
								</p>
							</div>

							<div
								class="mt-5 flex items-center justify-between gap-2 border-t border-border-light pt-3 text-xs font-semibold text-komdigi-link"
							>
								<span class="tabular-nums">{getServiceMeta(service)}</span>
								<ArrowRight
									size={14}
									strokeWidth={1.75}
									class="shrink-0 transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none"
									aria-hidden="true"
								/>
							</div>
						</a>
					{/each}
				</div>
			{:else}
				<p class="border-t border-border-light pt-6 text-sm text-ink-muted">
					Katalog layanan sedang dalam pembaruan.
				</p>
			{/if}
		</div>
	</section>

	<!-- [D] 02 / RINCIAN ADAPTIF PER LAYANAN (GEN-L02..L05) -->
	{#each services as service, idx (service.slug)}
		{@const mediaKey = getMediaKey(service.slug)}
		{@const hasReq = Boolean(service.requirements?.length)}
		{@const hasSteps = Boolean(service.steps?.length)}
		{@const hasUrl = isSafeHttpUrl(service.officialUrl)}
		{@const ecoPortals =
			service.slug === 'perizinan' || (!hasReq && !hasSteps)
				? getEcosystemPortals(service)
				: []}
		{@const isAltBg = idx % 2 === 1}
		{@const tag = sectionTags[service.slug] ?? 'Layanan'}

		<section
			id={service.slug}
			aria-labelledby={`title-${service.slug}`}
			class={[
				'svc-section border-b border-border-subtle',
				isAltBg ? 'bg-section-bg' : 'bg-background'
			]}
		>
			<div
				class="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
			>
				{#if service.slug === 'pengukuran'}
					<!-- 02.1 Banner atas 2.4:1 + split 5/7 -->
					{#if mediaKey}
						<figure class="mb-8 lg:mb-10">
							{@render mediaFrame(mediaKey, 'aspect-[2.4/1]')}
						</figure>
					{/if}
					<div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
						<header class="min-w-0 lg:col-span-5">
							<p class="svc-kicker tabular-nums">
								02.{idx + 1} / {tag}
							</p>
							<h2 id={`title-${service.slug}`} class="svc-title mt-1.5">
								{service.title}
							</h2>
							<p
								class="mt-3 text-sm leading-[1.7] text-ink-body sm:text-base"
							>
								{service.description}
							</p>
							<div class="mt-6">
								<Button
									href={hasUrl && service.officialUrl
										? service.officialUrl
										: '/kontak'}
									target={hasUrl ? '_blank' : undefined}
									rel={hasUrl ? 'noopener noreferrer' : undefined}
									class="svc-btn-press min-h-12 w-full rounded-full bg-komdigi-navy-mid px-6 text-xs font-semibold text-white normal-case shadow-none hover:bg-primary-navy sm:w-fit"
								>
									<span>
										{hasUrl
											? getServiceCtaLabel(service)
											: 'Ajukan via Kontak Balmon'}
									</span>
									<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
								</Button>
							</div>
						</header>

						<div class="min-w-0 space-y-8 lg:col-span-7">
							{#if hasReq && service.requirements}
								<div>
									<h3 class="svc-subhead">
										Persyaratan Dokumen ({service.requirements.length})
									</h3>
									<ul
										class="mt-3 divide-y divide-border-subtle border-y border-border-subtle"
									>
										{#each service.requirements as req, rIdx (`${service.slug}-r-${rIdx}`)}
											<li
												class="py-3.5 text-sm leading-relaxed text-primary-navy sm:text-[0.9375rem]"
											>
												{req}
											</li>
										{/each}
									</ul>
								</div>
							{/if}

							{#if hasSteps && service.steps}
								<div>
									<h3 class="svc-subhead">
										Alur Pelaksanaan ({service.steps.length})
									</h3>
									<ol
										class="mt-3 divide-y divide-border-subtle border-y border-border-subtle"
									>
										{#each service.steps as step, sIdx (`${service.slug}-s-${sIdx}`)}
											<li
												class="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-3 py-3.5 text-sm leading-relaxed text-primary-navy sm:text-[0.9375rem]"
											>
												<span
													class="text-xs font-bold text-komdigi-blue tabular-nums"
													aria-hidden="true"
												>
													{String(sIdx + 1).padStart(2, '0')}
												</span>
												<span>{step}</span>
											</li>
										{/each}
									</ol>
								</div>
							{/if}
						</div>
					</div>
				{:else if service.slug === 'perizinan'}
					<!-- 02.4 Media 3:2 kiri + Ekosistem 6 portal kanan -->
					<div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
						<header class="min-w-0 lg:col-span-5">
							{#if mediaKey}
								<figure class="mb-6">
									{@render mediaFrame(mediaKey, 'aspect-[3/2]')}
								</figure>
							{/if}
							<p class="svc-kicker tabular-nums">
								02.{idx + 1} / {tag}
							</p>
							<h2 id={`title-${service.slug}`} class="svc-title mt-1.5">
								{service.title}
							</h2>
							<p
								class="mt-3 text-sm leading-[1.7] text-ink-body sm:text-[0.9375rem]"
							>
								{service.description}
							</p>
							{#if hasUrl && service.officialUrl}
								<div class="mt-6">
									<Button
										href={service.officialUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="svc-btn-press min-h-12 w-full rounded-full bg-komdigi-blue px-6 text-xs font-semibold text-white normal-case shadow-none hover:bg-komdigi-royal sm:w-fit"
									>
										<span>{getServiceCtaLabel(service)}</span>
										<ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
										<span class="sr-only"> (buka di tab baru)</span>
									</Button>
								</div>
							{/if}
						</header>

						{#if ecoPortals.length > 0}
							<div
								class="min-w-0 rounded-2xl border border-border-subtle bg-background p-5 sm:p-6 lg:col-span-7"
							>
								<div
									class="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4"
								>
									<h3 class="svc-eco-title">
										Ekosistem Portal Perizinan &amp; Pembayaran
									</h3>
									<span class="text-xs font-medium text-ink-muted tabular-nums">
										{ecoPortals.length} tautan terkait
									</span>
								</div>
								<ul class="divide-y divide-border-light">
									{#each ecoPortals as portal (portal.id)}
										<li>
											<a
												href={portal.url}
												target="_blank"
												rel="noopener noreferrer"
												class="group flex min-h-12 items-center justify-between gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-section-bg"
											>
												<span class="min-w-0">
													<span
														class="flex flex-wrap items-center gap-2 text-sm font-bold text-primary-navy group-hover:text-komdigi-link"
													>
														<span>{portal.title}</span>
														{#if portal.id === 'telsus'}
															<span
																class="rounded-full bg-surface-gold-soft px-2 py-0.5 text-xs font-semibold text-gold-accessible"
															>
																Cek akses
															</span>
														{/if}
													</span>
													<span class="block truncate text-xs text-ink-muted">
														{getHostname(portal.url)}
													</span>
												</span>
												<span
													class="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-komdigi-link"
												>
													<span class="hidden sm:inline">Buka</span>
													<ExternalLink
														size={14}
														strokeWidth={1.75}
														aria-hidden="true"
													/>
												</span>
												<span class="sr-only"> (buka di tab baru)</span>
											</a>
										</li>
									{/each}
								</ul>
							</div>
						{/if}
					</div>
				{:else}
					<!-- 02.2 Sertifikasi (media kiri) & 02.3 Konsultasi (media kanan) -->
					{@const mediaRight = service.slug === 'konsultasi'}
					<div
						class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
					>
						{#if mediaKey}
							<figure
								class={[
									'min-w-0 lg:col-span-5',
									mediaRight && 'lg:order-last'
								]}
							>
								{@render mediaFrame(mediaKey, 'aspect-[4/3]')}
							</figure>
						{/if}

						<div class="min-w-0 lg:col-span-7">
							<p class="svc-kicker tabular-nums">
								02.{idx + 1} / {tag}
							</p>
							<h2 id={`title-${service.slug}`} class="svc-title mt-1.5">
								{service.title}
							</h2>
							<p
								class="mt-3 text-sm leading-[1.7] text-ink-body sm:text-base"
							>
								{service.description}
							</p>

							<div class="mt-6 flex flex-wrap items-center gap-3">
								{#if hasUrl && service.officialUrl}
									<Button
										href={service.officialUrl}
										target="_blank"
										rel="noopener noreferrer"
										class={[
											'svc-btn-press min-h-12 w-full rounded-full px-6 text-xs font-semibold text-white normal-case shadow-none sm:w-fit',
											mediaRight
												? 'bg-komdigi-navy-mid hover:bg-primary-navy'
												: 'bg-komdigi-blue hover:bg-komdigi-royal'
										]}
									>
										<span>{getServiceCtaLabel(service)}</span>
										<ExternalLink
											size={14}
											strokeWidth={1.75}
											aria-hidden="true"
										/>
										<span class="sr-only"> (buka di tab baru)</span>
									</Button>
								{:else}
									<Button
										href="/kontak"
										class="svc-btn-press min-h-12 w-full rounded-full bg-komdigi-navy-mid px-6 text-xs font-semibold text-white normal-case shadow-none hover:bg-primary-navy sm:w-fit"
									>
										<span>Ajukan via Kontak Balmon</span>
										<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
									</Button>
								{/if}
							</div>

							{#if hasReq && service.requirements}
								<div class="mt-8">
									<h3 class="svc-subhead">
										Persyaratan Dokumen ({service.requirements.length})
									</h3>
									<ul
										class={[
											'mt-3 divide-y divide-border-subtle border-y border-border-subtle',
											isAltBg && 'rounded-lg bg-background px-4'
										]}
									>
										{#each service.requirements as req, rIdx (`${service.slug}-r-${rIdx}`)}
											<li
												class="py-3.5 text-sm leading-relaxed text-primary-navy sm:text-[0.9375rem]"
											>
												{req}
											</li>
										{/each}
									</ul>
								</div>
							{/if}
						</div>
					</div>
				{/if}
			</div>
		</section>
	{/each}

	<!-- [E] 03 / DIREKTORI PORTAL RESMI (SEARCH + FILTER) -->
	<section
		id="portal-resmi"
		aria-labelledby="portal-title"
		class="svc-section border-b border-border-subtle bg-background"
	>
		<div
			class="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
		>
			<div
				class="mb-7 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-6"
			>
				<header class="lg:col-span-7">
					<p class="svc-kicker tabular-nums">03 / Direktori Resmi</p>
					<h2 id="portal-title" class="svc-title mt-1">
						Portal Pelayanan Resmi
					</h2>
				</header>

				<div class="lg:col-span-5">
					<label for="portal-search" class="sr-only">
						Cari portal pelayanan resmi
					</label>
					<div class="relative flex items-center">
						<Search
							size={16}
							strokeWidth={1.75}
							class="pointer-events-none absolute left-3.5 text-ink-muted"
							aria-hidden="true"
						/>
						<input
							id="portal-search"
							type="search"
							bind:value={portalQuery}
							onkeydown={(e) => {
								if (e.key === 'Escape' && (portalQuery || portalCategory !== 'all')) {
									e.stopPropagation();
									resetPortalFilters();
								}
							}}
							placeholder="Cari nama portal atau domain..."
							class="min-h-11 w-full rounded-lg border border-border-subtle bg-section-bg pr-12 pl-10 text-sm text-primary-navy placeholder:text-ink-muted focus:border-komdigi-royal focus:bg-background focus:outline-none"
						/>
						{#if portalQuery}
							<button
								type="button"
								onclick={() => (portalQuery = '')}
								aria-label="Hapus pencarian"
								class="absolute right-0 grid size-11 cursor-pointer place-items-center text-ink-muted hover:text-primary-navy"
							>
								<X size={16} strokeWidth={1.75} aria-hidden="true" />
							</button>
						{/if}
					</div>
				</div>
			</div>

			<div
				class="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
			>
				<div
					role="group"
					aria-label="Filter kategori portal resmi"
					class="svc-rail -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
				>
					{#each portalFilters as filter (filter.id)}
						{@const active = portalCategory === filter.id}
						<button
							type="button"
							aria-pressed={active}
							onclick={() => (portalCategory = filter.id)}
							class={[
								'min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition-colors duration-160',
								active
									? 'border-primary-navy bg-primary-navy text-white'
									: 'border-border-subtle bg-section-bg text-primary-navy hover:border-komdigi-blue/45 hover:bg-surface-soft'
							]}
						>
							{filter.label}
							<span class="tabular-nums opacity-80">({filter.count})</span>
						</button>
					{/each}
				</div>

				<p
					aria-live="polite"
					class="text-xs font-medium text-ink-muted tabular-nums sm:text-sm"
				>
					Menampilkan {filteredPortals.length} dari {officialPortals.length}
					portal resmi
				</p>
			</div>

			{#if filteredPortals.length > 0}
				<div
					class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
				>
					{#each filteredPortals as portal (portal.id)}
						{@const meta = portalMeta[portal.category]}
						{@const isAlert = portal.category === 'pengaduan'}
						<a
							href={portal.url}
							target="_blank"
							rel="noopener noreferrer"
							class={[
								'svc-portal-card group',
								isAlert
									? 'border-alert-red hover:bg-alert-red/[0.04]'
									: 'border-border-subtle hover:border-komdigi-blue'
							]}
						>
							<div class="mb-4 flex flex-wrap items-center justify-between gap-2">
								<span
									class={[
										'rounded-full px-2.5 py-0.5 text-xs font-semibold',
										isAlert
											? 'bg-[#FFF0EE] text-alert-red'
											: 'bg-surface-soft text-komdigi-link'
									]}
								>
									{meta.label}
								</span>

								{#if portal.id === 'telsus'}
									<span
										class="rounded-full bg-surface-gold-soft px-2 py-0.5 text-xs font-semibold text-gold-accessible"
									>
										Verifikasi koneksi
									</span>
								{:else}
									<ExternalLink
										size={14}
										strokeWidth={1.75}
										class={[
											'shrink-0 transition-transform duration-160 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none',
											isAlert
												? 'text-alert-red'
												: 'text-ink-muted group-hover:text-komdigi-blue'
										]}
										aria-hidden="true"
									/>
								{/if}
							</div>

							<h3 class="svc-card-title mb-3">{portal.title}</h3>

							<p
								class="mt-auto truncate border-t border-border-light pt-3 text-xs text-ink-muted"
							>
								{getHostname(portal.url)}
							</p>
							<span class="sr-only"> (buka di tab baru)</span>
						</a>
					{/each}
				</div>
			{:else}
				<div
					class="rounded-xl border border-dashed border-border-subtle bg-section-bg px-6 py-10 text-center"
				>
					<p class="text-sm font-semibold text-primary-navy">
						Tidak ada portal yang cocok dengan pencarian Anda.
					</p>
					<button
						type="button"
						onclick={resetPortalFilters}
						class="mt-4 min-h-11 cursor-pointer rounded-full bg-primary-navy px-5 text-xs font-semibold text-white transition-colors hover:bg-komdigi-navy-mid"
					>
						Reset filter
					</button>
				</div>
			{/if}

			{#if portalSourceUrl}
				<p class="mt-6">
					<a
						href={portalSourceUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-komdigi-link underline-offset-4 hover:underline"
					>
						<span>
							Sumber tautan resmi: Daftar Link Pelayanan
							{INSTITUTION_IDENTITY.shortName}
						</span>
						<ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
						<span class="sr-only"> (buka di tab baru)</span>
					</a>
				</p>
			{/if}
		</div>
	</section>

	<!-- [F] 04 / FAQ + GEN-L06 ILUSTRASI -->
	<section
		id="faq"
		aria-labelledby="faq-title"
		class="svc-section border-b border-border-subtle bg-section-bg"
	>
		<div
			class="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8"
		>
			<div class="min-w-0 lg:sticky lg:top-24 lg:col-span-5 xl:top-28">
				<p class="svc-kicker tabular-nums">04 / Bantuan Layanan</p>
				<h2 id="faq-title" class="svc-title mt-1 mb-5">
					Pertanyaan yang Sering Diajukan
				</h2>

				<figure class="mb-4">
					{@render mediaFrame('faq', 'aspect-video')}
					<figcaption class="mt-2.5 text-xs leading-relaxed text-ink-muted">
						Ilustrasi dampak penguat sinyal tanpa izin terhadap kanal resmi.
					</figcaption>
				</figure>

				<a
					href="/kontak"
					class="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-komdigi-link underline-offset-4 hover:underline"
				>
					<span>Butuh bantuan langsung?</span>
					<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
				</a>
			</div>

			<div class="min-w-0 lg:col-span-7">
				{#if data.faq.length > 0}
					<div
						class="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-background px-5 sm:px-6"
					>
						{#each data.faq as item, idx (item.question)}
							{@const isOpen = openFaqKey === item.question}
							{@const panelId = `faq-panel-${idx}`}
							<div>
								<button
									type="button"
									aria-expanded={isOpen}
									aria-controls={panelId}
									onclick={() => (openFaqKey = isOpen ? null : item.question)}
									class="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-sm font-bold text-primary-navy transition-colors hover:text-komdigi-link sm:text-base"
								>
									<span>{item.question}</span>
									<ChevronDown
										size={18}
										strokeWidth={1.75}
										class={[
											'shrink-0 text-komdigi-blue transition-transform duration-200 motion-reduce:transition-none',
											isOpen && 'rotate-180'
										]}
										aria-hidden="true"
									/>
								</button>

								<div
									id={panelId}
									inert={!isOpen}
									class={[
										'grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none',
										isOpen
											? 'grid-rows-[1fr] opacity-100'
											: 'grid-rows-[0fr] opacity-0'
									]}
								>
									<div class="min-h-0">
										<p
											class="pb-5 text-sm leading-[1.72] text-ink-body sm:text-[0.9375rem]"
										>
											{#each parseAnswerSegments(item.answer) as seg, sIdx (`${sIdx}-${seg.value}`)}
												{#if seg.type === 'link'}
													<a
														href={seg.value}
														target="_blank"
														rel="noopener noreferrer"
														class="font-semibold text-komdigi-link underline underline-offset-4 hover:text-komdigi-blue"
													>
														{formatUrlLabel(seg.value)}<span class="sr-only">
															(buka di tab baru)</span>
													</a>
												{:else}
													{seg.value}
												{/if}
											{/each}
										</p>
									</div>
								</div>
							</div>
						{/each}
					</div>
				{:else}
					<p class="border-t border-border-light pt-6 text-sm text-ink-muted">
						Daftar pertanyaan sedang dalam pembaruan.
					</p>
				{/if}
			</div>
		</div>
	</section>

	<!-- [G] CTA PENGADUAN PRIORITAS -->
	<section class="bg-background py-12 sm:py-16">
		<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
			<aside
				aria-labelledby="aduan-cta-heading"
				class="dark-card flex flex-col justify-between gap-7 rounded-2xl border-l-4 border-alert-red bg-primary-navy p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:p-10"
			>
				<div class="max-w-2xl space-y-2">
					<p
						class="text-xs font-semibold tracking-[0.08em] text-[#F1C972] uppercase"
					>
						Layanan Bebas Biaya · Prioritas
					</p>
					<h2 id="aduan-cta-heading" class="cta-title">
						Mengalami gangguan frekuensi radio?
					</h2>
					<p class="cta-copy text-sm leading-relaxed sm:text-base">
						Laporkan interferensi berbahaya yang mengganggu penerbangan,
						maritim, penyiaran, atau jaringan seluler berizin di wilayah Riau.
					</p>
				</div>

				<div class="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
					<a
						href="/layanan/pengaduan-gangguan"
						class="svc-btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-alert-red px-6 text-xs font-semibold text-white transition-colors hover:bg-[#7D000D]"
					>
						<span>Lihat cara mengadu</span>
						<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
					</a>
					<a
						href="/kontak"
						class="svc-btn-press inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
					>
						Kontak Kantor
					</a>
				</div>
			</aside>
		</div>
	</section>
</div>

<style>
	/* Override unlayered internal.css secara rapi */
	.internal-page.services-page {
		padding: 0;
		background: var(--color-background);
	}
	.internal-page.services-page .svc-hero-title {
		max-width: 19ch;
		margin-top: 0.75rem;
		font-size: clamp(1.9rem, 4.4vw, 3.25rem);
		font-weight: 700;
		line-height: 1.08;
		letter-spacing: -0.04em;
		color: var(--color-primary-navy);
	}
	.internal-page.services-page .svc-title {
		font-size: clamp(1.4rem, 2.8vw, 2.125rem);
		font-weight: 700;
		line-height: 1.15;
		letter-spacing: -0.03em;
		color: var(--color-primary-navy);
	}
	.internal-page.services-page .svc-kicker {
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-gold-accessible);
	}
	.internal-page.services-page .svc-subhead {
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-ink-muted);
	}
	.internal-page.services-page .svc-card-title {
		font-size: 0.9375rem;
		font-weight: 700;
		line-height: 1.35;
		color: var(--color-primary-navy);
	}
	.internal-page.services-page .svc-eco-title {
		font-size: 1.125rem;
		font-weight: 700;
		line-height: 1.3;
		color: var(--color-primary-navy);
	}
	.internal-page.services-page .dark-card h2.cta-title {
		color: #fff;
		font-size: clamp(1.375rem, 2.6vw, 2rem);
		font-weight: 700;
		line-height: 1.2;
		letter-spacing: -0.025em;
	}
	.internal-page.services-page .dark-card p.cta-copy {
		color: #cbd8e3;
	}
	.internal-page.services-page :is(a, button, input):focus-visible {
		outline: 2px solid var(--color-komdigi-royal);
		outline-offset: 2px;
	}
	.internal-page.services-page .dark-card :is(a, button):focus-visible {
		outline-color: #fff;
	}
	.internal-page.services-page .svc-section {
		scroll-margin-top: 5.5rem;
	}
	@media (min-width: 1280px) {
		.internal-page.services-page .svc-section {
			scroll-margin-top: 6rem;
		}
	}

	/* Scrollbar bersih di mobile rail */
	.svc-rail {
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
	}
	.svc-rail::-webkit-scrollbar {
		display: none;
	}

	/* Kartu Katalog & Portal */
	.internal-page.services-page .svc-card,
	.internal-page.services-page .svc-portal-card {
		display: flex;
		min-width: 0;
		flex-direction: column;
		border-radius: 1rem;
		border: 1px solid var(--color-border-subtle);
		background: var(--color-background);
		padding: 1.25rem;
		transition:
			border-color 160ms var(--ease-standard),
			transform 160ms var(--ease-enter);
	}
	.svc-photo {
		transition: transform 300ms var(--ease-enter);
	}
	.svc-btn-press:active {
		transform: scale(0.985);
	}
	@media (hover: hover) {
		.internal-page.services-page .svc-card:hover {
			border-color: var(--color-komdigi-blue);
			transform: translateY(-2px);
		}
		.internal-page.services-page .svc-portal-card:hover {
			transform: translateY(-2px);
		}
		.svc-photo:hover {
			transform: scale(1.015);
		}
	}

	/* =====================================================================
	   Mini Side Navigation (lg+): strip tick ramping (w-8) -> panel saat hover
	   ===================================================================== */
	.svc-side-nav {
		position: fixed;
		right: 0.5rem;
		top: 50%;
		z-index: 30;
		display: none;
		flex-direction: column;
		width: 2rem;
		overflow: hidden;
		border-radius: 1rem;
		border: 1px solid transparent;
		background: rgba(255, 255, 255, 0.72);
		backdrop-filter: blur(8px);
		opacity: 0;
		visibility: hidden;
		pointer-events: none;
		transform: translate3d(0.75rem, -50%, 0);
		transition:
			opacity 220ms var(--ease-enter),
			transform 220ms var(--ease-enter),
			width 220ms var(--ease-enter),
			background-color 180ms var(--ease-standard),
			border-color 180ms var(--ease-standard),
			box-shadow 220ms var(--ease-standard),
			visibility 0s linear 220ms;
	}
	@media (min-width: 1024px) {
		.svc-side-nav {
			display: flex;
		}
	}
	.svc-side-nav[data-docked='true'] {
		opacity: 0.78;
		visibility: visible;
		pointer-events: auto;
		transform: translate3d(0, -50%, 0);
		transition:
			opacity 220ms var(--ease-enter),
			transform 220ms var(--ease-enter),
			width 220ms var(--ease-enter),
			background-color 180ms var(--ease-standard),
			border-color 180ms var(--ease-standard),
			box-shadow 220ms var(--ease-standard),
			visibility 0s linear 0s;
	}
	.svc-side-nav:focus-within,
	.svc-side-nav:hover {
		width: 12.75rem;
		opacity: 1;
		border-color: var(--color-border-subtle);
		background: rgba(255, 255, 255, 0.96);
		box-shadow: 0 14px 32px -18px rgba(16, 47, 70, 0.28);
	}
	.side-track {
		position: absolute;
		top: 0.75rem;
		right: 0;
		bottom: 0.75rem;
		width: 2px;
		background: var(--color-border-light);
		pointer-events: none;
	}
	.side-fill {
		display: block;
		size: 100%;
		width: 100%;
		height: 100%;
		background: var(--color-institutional-gold);
		transform-origin: top center;
	}
	.side-list {
		display: flex;
		flex-direction: column;
		padding: 0.375rem 0;
	}
	.internal-page.services-page .side-link,
	.side-top-btn {
		display: flex;
		min-height: 2.75rem;
		align-items: center;
		justify-content: flex-end;
		color: var(--color-ink-muted);
		cursor: pointer;
		transition:
			background-color 160ms var(--ease-standard),
			color 160ms var(--ease-standard);
	}
	.internal-page.services-page .side-link:hover,
	.side-top-btn:hover {
		background: var(--color-surface-ice);
		color: var(--color-primary-navy);
	}
	.internal-page.services-page .side-link[data-state='active'] {
		color: var(--color-primary-navy);
		font-weight: 700;
	}
	.side-label {
		flex: 1;
		min-width: 0;
		padding-left: 0.875rem;
		text-align: right;
		font-size: 0.75rem;
		white-space: nowrap;
		opacity: 0;
		transform: translateX(4px);
		pointer-events: none;
		transition:
			opacity 160ms var(--ease-standard),
			transform 180ms var(--ease-enter);
	}
	.svc-side-nav:hover .side-label,
	.svc-side-nav:focus-within .side-label {
		opacity: 1;
		transform: translateX(0);
	}
	.side-tick-wrap {
		display: inline-flex;
		flex-shrink: 0;
		width: 2rem;
		align-items: center;
		justify-content: center;
	}
	.side-tick {
		height: 2px;
		width: 0.5rem;
		border-radius: 9999px;
		background: #9ab1c1;
		transition:
			width 180ms var(--ease-enter),
			background-color 160ms var(--ease-standard);
	}
	.side-link[data-state='passed'] .side-tick {
		width: 0.625rem;
		background: var(--color-komdigi-blue);
	}
	.side-link[data-state='active'] .side-tick {
		width: 1rem;
		background: var(--color-institutional-gold);
	}
	.side-top-btn {
		border-top: 1px solid var(--color-border-light);
	}
	.svc-side-nav :is(a, button):focus-visible {
		outline-offset: -2px;
	}
	@media (prefers-reduced-motion: reduce) {
		.svc-side-nav,
		.side-label,
		.side-tick,
		.svc-card,
		.svc-portal-card,
		.svc-photo {
			transition: none !important;
			transform: none !important;
		}
	}
	@media print {
		.svc-side-nav {
			display: none !important;
		}
	}
</style>