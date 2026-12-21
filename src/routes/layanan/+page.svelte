<script lang="ts">
	import '$lib/internal.css';
	import { untrack } from 'svelte';
	import {
		ArrowRight,
		BadgeCheck,
		BookOpen,
		ChevronDown,
		ClipboardCheck,
		ExternalLink,
		FileText,
		MessagesSquare,
		MessageSquareWarning,
		ScanSearch,
		Search,
		ShieldCheck,
		X
	} from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import type { OfficialServiceCategory } from '$lib/types/services';
	import type { PageProps } from './$types';

	// [1] Data & Konstanta
	let { data }: PageProps = $props();

	const services = $derived(
		[...data.services].filter((s) => s.active).sort((a, b) => a.homeOrder - b.homeOrder)
	);
	const officialPortals = $derived(data.officialPortals.filter((p) => isSafeHttpUrl(p.url)));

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

	const portalMeta: Record<OfficialServiceCategory, { label: string; icon: typeof BookOpen }> = {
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

	// [2] State UI Interaktif
	let activeHash = $state(
		untrack(() => (data.services[0]?.slug ? `#${data.services[0].slug}` : '#portal-resmi'))
	);
	let railEl = $state<HTMLElement | null>(null);
	let canScrollLeft = $state(false);
	let canScrollRight = $state(false);

	let portalCategory = $state<OfficialServiceCategory | 'all'>('all');
	let portalQuery = $state('');
	let openFaqKey = $state<string | null>(untrack(() => data.faq[0]?.question ?? null));

	// [3] State Turunan (Nav, Portal Filter & Tautan Pendukung #perizinan)
	const navItems = $derived([
		...services.map((s) => ({ hash: `#${s.slug}`, label: shortLabels[s.slug] ?? s.title })),
		{ hash: '#portal-resmi', label: 'Portal Resmi' },
		{ hash: '#faq', label: 'FAQ' }
	]);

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
			if (portalCategory !== 'all' && p.category !== portalCategory) return false;
			if (!q) return true;
			const catLabel = portalMeta[p.category]?.label.toLowerCase() ?? '';
			return (
				p.title.toLowerCase().includes(q) ||
				catLabel.includes(q) ||
				getHostname(p.url).toLowerCase().includes(q)
			);
		});
	});

	const portalSourceUrl = $derived.by(() => {
		const candidate = officialPortals.find((p) => isSafeHttpUrl(p.sourceUrl))?.sourceUrl;
		return candidate ?? null;
	});

	// [4] Helper Aman (URL, Tokenizer FAQ Tanpa {@html}, Label Aksi)
	function isSafeHttpUrl(raw?: string | null): boolean {
		if (!raw) return false;
		const trimmed = raw.trim();
		return /^https?:\/\/\S+$/i.test(trimmed);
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
			const path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '');
			return `${host}${path}`;
		} catch {
			return url;
		}
	}

	function getServiceIcon(iconKey: string) {
		return serviceIcons[iconKey as keyof typeof serviceIcons] ?? FileText;
	}

	function getServiceMeta(service: (typeof services)[number]): string {
		const parts: string[] = [];
		if (service.requirements?.length) parts.push(`${service.requirements.length} syarat`);
		if (service.steps?.length) parts.push(`${service.steps.length} langkah`);
		if (service.slug === 'konsultasi' && service.officialUrl) parts.push('WhatsApp');
		else if (service.officialUrl) parts.push('Portal resmi');
		return parts.join(' · ') || 'Panduan layanan';
	}

	function getServiceCtaLabel(service: (typeof services)[number]): string {
		if (service.slug === 'konsultasi') return 'Hubungi via WhatsApp';
		if (service.slug === 'perizinan') return 'Buka Portal ISR';
		if (service.slug === 'sertifikasi') return 'Buka Portal Sertifikasi';
		return 'Buka tautan layanan';
	}

	function getSupportingPortals(service: (typeof services)[number]) {
		const priority = ['panduan', 'billing', 'iar-ikrap', 'maritim', 'telsus'];
		return officialPortals
			.filter(
				(p) =>
					p.url !== service.officialUrl &&
					(p.category === 'perizinan' || p.category === 'pembayaran' || p.category === 'panduan')
			)
			.sort((a, b) => {
				const ai = priority.indexOf(a.id);
				const bi = priority.indexOf(b.id);
				return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
			})
			.slice(0, 4);
	}

	function parseAnswerSegments(
		text: string
	): Array<{ type: 'text' | 'link'; value: string }> {
		const urlPattern = /https?:\/\/[^\s]+/g;
		const segments: Array<{ type: 'text' | 'link'; value: string }> = [];
		let lastIndex = 0;

		for (const match of text.matchAll(urlPattern)) {
			const start = match.index ?? 0;
			if (start > lastIndex) {
				segments.push({ type: 'text', value: text.slice(lastIndex, start) });
			}
			const raw = match[0];
			const cleaned = raw.replace(/[.,;:!?)]+$/, '');
			const trailing = raw.slice(cleaned.length);
			if (isSafeHttpUrl(cleaned)) {
				segments.push({ type: 'link', value: cleaned });
			} else {
				segments.push({ type: 'text', value: cleaned });
			}
			if (trailing) {
				segments.push({ type: 'text', value: trailing });
			}
			lastIndex = start + raw.length;
		}
		if (lastIndex < text.length) {
			segments.push({ type: 'text', value: text.slice(lastIndex) });
		}
		return segments;
	}

	function resetPortalFilters() {
		portalCategory = 'all';
		portalQuery = '';
	}

	function updateRailHints() {
		if (!railEl) return;
		canScrollLeft = railEl.scrollLeft > 4;
		canScrollRight = railEl.scrollLeft + railEl.clientWidth < railEl.scrollWidth - 4;
	}

	// Scrollspy ringan berbasis requestAnimationFrame
	$effect(() => {
		if (typeof window === 'undefined') return;
		const items = navItems;
		if (items.length === 0) return;

		let raf = 0;
		const syncActive = () => {
			raf = 0;
			const navOffset = window.matchMedia('(min-width: 1280px)').matches ? 78 : 68;
			const anchor = navOffset + 120;
			const nearBottom =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;

			if (nearBottom) {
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
		const onScroll = () => (raf ||= requestAnimationFrame(syncActive));

		syncActive();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		return () => {
			if (raf) cancelAnimationFrame(raf);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});

	// Edge-fade rail navigasi mobile hanya saat konten meluap
	$effect(() => {
		const el = railEl;
		void navItems.length;
		if (!el) return;

		updateRailHints();
		const onScroll = () => updateRailHints();
		el.addEventListener('scroll', onScroll, { passive: true });
		const ro = new ResizeObserver(updateRailHints);
		ro.observe(el);
		return () => {
			el.removeEventListener('scroll', onScroll);
			ro.disconnect();
		};
	});
</script>

<svelte:head>
	<title>Layanan Publik | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Katalog layanan, panduan, portal perizinan ISR, pembayaran, layanan radio nelayan, dan pengaduan gangguan Balmon Pekanbaru."
	/>
</svelte:head>

<div class="internal-page services-page antialiased">
	<!-- [A] HERO -->
	<header class="border-b border-border-subtle bg-white">
		<div class="page-width px-4 pt-6 pb-8 sm:px-6 sm:pt-8 sm:pb-10 lg:px-8 lg:pt-10 lg:pb-12">
			<nav aria-label="Jejak halaman" class="breadcrumb-nav">
				<a href="/">Beranda</a>
				<span aria-hidden="true">/</span>
				<span aria-current="page">Layanan Publik</span>
			</nav>

			<div class="split mt-4 lg:items-end">
				<div class="min-w-0">
					<div class="flex items-center gap-2.5">
						<span class="h-px w-6 shrink-0 bg-institutional-gold" aria-hidden="true"></span>
						<p class="svc-index">Layanan Publik Resmi</p>
					</div>
					<h1 class="svc-hero-title mt-3">Pengelolaan & Pengawasan Spektrum</h1>
				</div>

				<div class="min-w-0 space-y-4">
					<p class="max-w-xl text-sm leading-relaxed text-ink-body sm:text-base">
						Pilih layanan teknis, persyaratan dokumen, atau akses langsung portal perizinan resmi
						Kementerian Komunikasi dan Digital di Provinsi Riau.
					</p>

					<div class="flex flex-wrap items-center gap-2.5">
						<a
							href="#portal-resmi"
							class="inline-flex min-h-11 items-center gap-2 rounded-lg bg-komdigi-navy-mid px-4 text-xs font-semibold text-white transition-colors duration-160 hover:bg-komdigi-royal"
						>
							Portal Resmi ({officialPortals.length})
							<ArrowRight size={14} aria-hidden="true" />
						</a>
						<a
							href="/layanan/pengaduan-gangguan"
							class="inline-flex min-h-11 items-center gap-2 rounded-lg border border-alert-red/30 bg-white px-4 text-xs font-semibold text-alert-red transition-colors duration-160 hover:border-alert-red hover:bg-alert-red/5"
						>
							<MessageSquareWarning size={14} aria-hidden="true" />
							Pengaduan Gangguan
						</a>
					</div>
				</div>
			</div>
		</div>
	</header>

	<!-- [B] STICKY JUMP RAIL -->
	<nav
		class="svc-subnav border-b border-border-subtle bg-white/95 backdrop-blur-md"
		aria-label="Navigasi bagian layanan"
	>
		<div class="page-width relative px-4 sm:px-6 lg:px-8">
			<div
				bind:this={railEl}
				class="svc-rail flex snap-x gap-1 overflow-x-auto sm:gap-5 lg:gap-7"
				data-fade-left={canScrollLeft}
				data-fade-right={canScrollRight}
			>
				{#each navItems as item (item.hash)}
					{@const isActive = activeHash === item.hash}
					<a
						href={item.hash}
						aria-current={isActive ? 'location' : undefined}
						onclick={() => (activeHash = item.hash)}
						class="svc-rail-link inline-flex min-h-12 shrink-0 snap-start items-center px-2.5 text-sm font-medium whitespace-nowrap sm:px-0"
						data-active={isActive}
					>
						{item.label}
					</a>
				{/each}
			</div>
		</div>
	</nav>

	<!-- [C] 01 / RINGKASAN KATALOG LAYANAN -->
	<section aria-labelledby="katalog-title" class="border-b border-border-subtle bg-section-bg">
		<div class="page-width px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
			<div class="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
				<div>
					<p class="svc-index">01 / Katalog</p>
					<h2 id="katalog-title" class="svc-title mt-1.5">Pilih Kebutuhan Layanan</h2>
				</div>
				<p class="meta">Klik kartu untuk langsung menuju syarat & alur.</p>
			</div>

			{#if services.length > 0}
				<div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
					{#each services as service, idx (service.slug)}
						{@const Icon = getServiceIcon(service.icon)}
						<a href="#{service.slug}" class="svc-card group">
							<div class="flex items-center justify-between gap-3">
								<span
									class="grid size-9 shrink-0 place-items-center rounded-lg bg-surface-ice text-komdigi-royal transition-colors duration-160 group-hover:bg-komdigi-royal group-hover:text-white"
									aria-hidden="true"
								>
									<Icon size={18} strokeWidth={1.85} />
								</span>
								<span class="text-xs font-semibold tracking-[0.12em] text-ink-muted tabular-nums">
									{String(idx + 1).padStart(2, '0')}
								</span>
							</div>

							<div class="mt-4 min-w-0 flex-1">
								<h3 class="text-[0.9375rem] leading-snug font-semibold text-ink-primary">
									{service.title}
								</h3>
								<p class="mt-1.5 text-xs leading-relaxed text-ink-muted">
									{service.summary}
								</p>
							</div>

							<div
								class="mt-4 flex items-center justify-between gap-2 border-t border-border-light pt-3 text-xs"
							>
								<span class="font-medium text-ink-muted">{getServiceMeta(service)}</span>
								<ArrowRight
									size={14}
									class="shrink-0 text-komdigi-royal transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none"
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

	<!-- [D] 02 / RINCIAN PERSYARATAN & ALUR LAYANAN -->
	{#each services as service, idx (service.slug)}
		{@const hasRequirements = Boolean(service.requirements?.length)}
		{@const hasSteps = Boolean(service.steps?.length)}
		{@const supportingPortals = !hasRequirements && !hasSteps ? getSupportingPortals(service) : []}
		{@const hasOfficialUrl = isSafeHttpUrl(service.officialUrl)}

		<section
			id={service.slug}
			class={[
				'svc-section border-b border-border-subtle',
				idx % 2 === 0 ? 'bg-white' : 'bg-section-bg'
			]}
			aria-labelledby={`title-${service.slug}`}
		>
			<div class="page-width px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
				<div class="split lg:items-start">
					<!-- Ringkasan & Aksi Utama -->
					<header class="min-w-0">
						<p class="svc-index">
							02.{idx + 1} / Layanan
						</p>
						<h2 id={`title-${service.slug}`} class="svc-title mt-2">
							{service.title}
						</h2>
						<p class="mt-3 max-w-[58ch] text-sm leading-[1.7] text-ink-body sm:text-[0.9375rem]">
							{service.description}
						</p>

						<div class="mt-6 flex flex-wrap items-center gap-3">
							{#if hasOfficialUrl && service.officialUrl}
								<Button
									href={service.officialUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-komdigi-navy-mid px-5 text-xs font-semibold tracking-normal text-white normal-case hover:bg-komdigi-royal"
								>
									{getServiceCtaLabel(service)}
									<ExternalLink size={14} aria-hidden="true" />
									<span class="sr-only"> {service.title} (buka di tab baru)</span>
								</Button>
								<span class="meta tabular-nums">
									{service.slug === 'konsultasi'
										? 'Layanan WhatsApp resmi'
										: getHostname(service.officialUrl)}
								</span>
							{:else}
								<Button
									href="/kontak"
									class="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-komdigi-navy-mid px-5 text-xs font-semibold tracking-normal text-white normal-case hover:bg-komdigi-royal"
								>
									Ajukan via Kontak Balmon
									<ArrowRight size={14} aria-hidden="true" />
								</Button>
							{/if}
						</div>
					</header>

					<!-- Persyaratan / Alur / Tautan Pendukung (anti-ruang kosong) -->
					<div class="min-w-0 space-y-7">
						{#if hasRequirements && service.requirements}
							<div>
								<h3 class="text-xs font-semibold tracking-[0.12em] text-ink-primary uppercase">
									Persyaratan Dokumen ({service.requirements.length})
								</h3>
								<ul class="mt-3 divide-y divide-border-light border-y border-border-light">
									{#each service.requirements as req (req)}
										<li class="flex items-start gap-3 py-3 text-sm leading-relaxed text-ink-body">
											<span
												class="mt-2 size-1.5 shrink-0 rounded-full bg-institutional-gold"
												aria-hidden="true"
											></span>
											<span>{req}</span>
										</li>
									{/each}
								</ul>
							</div>
						{/if}

						{#if hasSteps && service.steps}
							<div>
								<h3 class="text-xs font-semibold tracking-[0.12em] text-ink-primary uppercase">
									Alur Pelaksanaan ({service.steps.length})
								</h3>
								<ol class="mt-3 divide-y divide-border-light border-y border-border-light">
									{#each service.steps as step, sIdx (step)}
										<li class="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-3 text-sm leading-relaxed text-ink-body">
											<span
												class="pt-0.5 text-xs font-semibold tracking-[0.08em] text-gold-accessible tabular-nums"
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

						{#if supportingPortals.length > 0}
							<div>
								<h3 class="text-xs font-semibold tracking-[0.12em] text-ink-primary uppercase">
									Tautan Pendukung Perizinan & Pembayaran
								</h3>
								<ul class="mt-3 divide-y divide-border-light border-y border-border-light">
									{#each supportingPortals as portal (portal.id)}
										<li>
											<a
												href={portal.url}
												target="_blank"
												rel="noopener noreferrer"
												class="group flex min-h-12 items-center justify-between gap-4 py-2.5 transition-colors duration-160 hover:text-komdigi-blue"
											>
												<span class="min-w-0">
													<span class="block text-sm font-semibold text-ink-primary group-hover:text-komdigi-blue">
														{portal.title}
													</span>
													<span class="meta block truncate">{getHostname(portal.url)}</span>
												</span>
												<ExternalLink
													size={15}
													class="shrink-0 text-ink-muted transition-colors group-hover:text-komdigi-blue"
													aria-hidden="true"
												/>
												<span class="sr-only"> (buka di tab baru)</span>
											</a>
										</li>
									{/each}
								</ul>
							</div>
						{/if}
					</div>
				</div>
			</div>
		</section>
	{/each}

	<!-- [E] 03 / DIREKTORI PORTAL RESMI (Filter + Search) -->
	<section
		id="portal-resmi"
		class={[
			'svc-section border-b border-border-subtle',
			services.length % 2 === 0 ? 'bg-white' : 'bg-section-bg'
		]}
		aria-labelledby="portal-title"
	>
		<div class="page-width px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
			<div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
				<header class="max-w-xl">
					<p class="svc-index">03 / Direktori Resmi</p>
					<h2 id="portal-title" class="svc-title mt-2">Portal Pelayanan Resmi</h2>
					<p class="meta mt-2.5 leading-relaxed">
						Saring berdasarkan kategori atau cari nama portal untuk langsung mengakses sistem resmi.
					</p>
				</header>

				<!-- Kolom Pencarian Portal -->
				<div class="relative w-full lg:max-w-xs">
					<Search
						size={16}
						class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-muted"
						aria-hidden="true"
					/>
					<input
						type="search"
						bind:value={portalQuery}
						onkeydown={(e) => {
							if (e.key === 'Escape' && portalQuery) {
								e.stopPropagation();
								portalQuery = '';
							}
						}}
						placeholder="Cari portal (mis. ISR, billing, nelayan)"
						aria-label="Cari portal pelayanan resmi"
						class="min-h-11 w-full rounded-lg border border-border-subtle bg-white pr-10 pl-10 text-sm text-ink-primary placeholder:text-ink-muted focus:border-komdigi-royal focus:outline-none"
					/>
					{#if portalQuery}
						<button
							type="button"
							onclick={() => (portalQuery = '')}
							aria-label="Hapus pencarian portal"
							class="absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-ink-muted hover:bg-surface-ice hover:text-ink-primary"
						>
							<X size={14} aria-hidden="true" />
						</button>
					{/if}
				</div>
			</div>

			<!-- Filter Kategori (Horizontal Scroll di Mobile) -->
			<div
				class="svc-rail mt-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap"
				role="tablist"
				aria-label="Filter kategori portal resmi"
			>
				{#each portalFilters as filter (filter.id)}
					{@const active = portalCategory === filter.id}
					<button
						type="button"
						role="tab"
						aria-selected={active}
						onclick={() => (portalCategory = filter.id)}
						class={[
							'inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold whitespace-nowrap transition-colors duration-160',
							active
								? 'border-primary-navy bg-primary-navy text-white'
								: 'border-border-subtle bg-white text-ink-secondary hover:border-komdigi-royal/50 hover:bg-surface-ice hover:text-komdigi-royal'
						]}
					>
						<span>{filter.label}</span>
						<span class={['tabular-nums', active ? 'text-white/75' : 'text-ink-muted']}>
							{filter.count}
						</span>
					</button>
				{/each}
			</div>

			<!-- Grid Portal -->
			{#if filteredPortals.length > 0}
				<div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
					{#each filteredPortals as portal (portal.id)}
						{@const meta = portalMeta[portal.category]}
						{@const CatIcon = meta.icon}
						<a
							href={portal.url}
							target="_blank"
							rel="noopener noreferrer"
							class="svc-portal-card group"
						>
							<div class="flex items-center justify-between gap-2">
								<span
									class="inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold tracking-[0.08em] text-gold-accessible uppercase"
								>
									<CatIcon size={13} strokeWidth={1.9} aria-hidden="true" />
									{meta.label}
								</span>
								<ExternalLink
									size={14}
									class="shrink-0 text-ink-muted transition-transform duration-160 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-komdigi-blue motion-reduce:transition-none"
									aria-hidden="true"
								/>
							</div>

							<h3 class="mt-3 text-sm leading-snug font-semibold text-ink-primary group-hover:text-komdigi-blue">
								{portal.title}
							</h3>

							<p class="mt-auto pt-3 text-xs text-ink-muted tabular-nums">
								{getHostname(portal.url)}
							</p>
							<span class="sr-only"> (buka di tab baru)</span>
						</a>
					{/each}
				</div>
			{:else}
				<div class="mt-6 flex flex-col items-start gap-3 rounded-xl border border-dashed border-border-subtle bg-white p-6">
					<p class="text-sm text-ink-body">
						Tidak ada portal resmi yang cocok dengan pencarian
						{#if portalQuery.trim()}“<strong>{portalQuery.trim()}</strong>”{/if}.
					</p>
					<button
						type="button"
						onclick={resetPortalFilters}
						class="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-border-subtle bg-section-bg px-3.5 text-xs font-semibold text-ink-primary hover:border-komdigi-royal hover:text-komdigi-royal"
					>
						Reset filter
					</button>
				</div>
			{/if}

			{#if portalSourceUrl}
				<p class="meta mt-6 flex flex-wrap items-center gap-x-2 gap-y-1">
					<span>Sumber tautan resmi:</span>
					<a
						href={portalSourceUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-8 items-center gap-1 font-semibold text-komdigi-royal underline underline-offset-4 hover:text-komdigi-blue"
					>
						Daftar Link Pelayanan Balmon Pekanbaru
						<ExternalLink size={12} aria-hidden="true" />
						<span class="sr-only"> (buka di tab baru)</span>
					</a>
				</p>
			{/if}
		</div>
	</section>

	<!-- [F] 04 / FAQ LAYANAN (Accordion Halus + Link Otomatis) -->
	<section
		id="faq"
		class={[
			'svc-section border-b border-border-subtle',
			services.length % 2 === 0 ? 'bg-section-bg' : 'bg-white'
		]}
		aria-labelledby="faq-title"
	>
		<div class="page-width px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
			<div class="split">
				<header class="min-w-0 lg:sticky lg:top-[140px] lg:self-start">
					<p class="svc-index">04 / Bantuan Layanan</p>
					<h2 id="faq-title" class="svc-title mt-2">Pertanyaan yang Sering Diajukan</h2>
					<p class="meta mt-3 max-w-xs leading-relaxed">
						Ringkasan jawaban terkait biaya aduan, syarat ISR, dan ketentuan teknis perangkat.
					</p>
					<a href="/kontak" class="action-link mt-3">
						Butuh bantuan langsung?
						<ArrowRight size={14} aria-hidden="true" />
					</a>
				</header>

				<div class="min-w-0">
					{#if data.faq.length > 0}
						<div class="divide-y divide-border-light border-y border-border-subtle">
							{#each data.faq as item, idx (item.question)}
								{@const isOpen = openFaqKey === item.question}
								{@const panelId = `faq-panel-${idx}`}
								<div>
									<button
										type="button"
										onclick={() => (openFaqKey = isOpen ? null : item.question)}
										aria-expanded={isOpen}
										aria-controls={panelId}
										class="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-ink-primary transition-colors duration-160 hover:text-komdigi-blue sm:text-[0.9375rem]"
									>
										<span>{item.question}</span>
										<ChevronDown
											size={17}
											class={[
												'shrink-0 text-ink-muted transition-transform duration-200 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none',
												isOpen && 'rotate-180 text-komdigi-royal'
											]}
											aria-hidden="true"
										/>
									</button>

									<div
										id={panelId}
										inert={!isOpen}
										class={[
											'grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none',
											isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
										]}
									>
										<div class="min-h-0">
											<p class="max-w-2xl pb-5 text-sm leading-[1.72] text-ink-body">
												{#each parseAnswerSegments(item.answer) as seg, sIdx (`${sIdx}-${seg.value}`)}
													{#if seg.type === 'link'}
														<a
															href={seg.value}
															target="_blank"
															rel="noopener noreferrer"
															class="font-semibold text-komdigi-royal underline underline-offset-4 hover:text-komdigi-blue"
														>
															{formatUrlLabel(seg.value)}<span class="sr-only"> (buka di tab baru)</span>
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
		</div>
	</section>

	<!-- [G] CTA PENGADUAN GANGGUAN PRIORITAS -->
	<div class={services.length % 2 === 0 ? 'bg-white' : 'bg-section-bg'}>
		<div class="page-width px-4 pt-12 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
			<aside
				aria-labelledby="aduan-cta-heading"
				class="relative overflow-hidden rounded-xl bg-primary-navy p-6 text-white sm:p-8 lg:p-10"
			>
				<span
					class="absolute inset-y-0 left-0 w-1 bg-alert-red"
					aria-hidden="true"
				></span>

				<div class="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-10">
					<div class="max-w-2xl">
						<p class="text-xs font-semibold tracking-[0.14em] text-[#e5b558] uppercase">
							Layanan Bebas Biaya · Prioritas
						</p>
						<h2 id="aduan-cta-heading" class="svc-cta-title mt-2.5">
							Mengalami gangguan frekuensi radio?
						</h2>
						<p class="mt-2.5 text-sm leading-relaxed text-white/85">
							Laporkan interferensi berbahaya yang mengganggu penerbangan, maritim, penyiaran, atau
							jaringan seluler berizin di wilayah Riau.
						</p>
					</div>

					<div class="flex flex-col gap-2.5 sm:flex-row lg:justify-end">
						<Button
							href="/layanan/pengaduan-gangguan"
							size="lg"
							class="h-11 w-full cursor-pointer bg-alert-red px-5 text-sm font-semibold tracking-normal text-white normal-case shadow-none hover:bg-[#7D000D] sm:w-auto"
						>
							Lihat cara mengadu
							<ArrowRight size={15} aria-hidden="true" />
						</Button>
						<Button
							href="/kontak"
							size="lg"
							variant="outline"
							class="h-11 w-full cursor-pointer border-white/25 bg-transparent px-5 text-sm font-semibold tracking-normal text-white normal-case shadow-none hover:border-white/50 hover:bg-white/10 hover:text-white sm:w-auto"
						>
							Kontak Kantor
						</Button>
					</div>
				</div>
			</aside>
		</div>
	</div>
</div>

<style>
	/* Override unlayered internal.css secara rapi tanpa !important */
	.internal-page.services-page {
		padding: 0;
		background: var(--color-section-bg);
	}

	.internal-page.services-page :is(h1, h2, h3, p, li, a) {
		overflow-wrap: break-word;
	}

	.internal-page.services-page :is(a, button, input):focus-visible {
		outline: 2px solid var(--color-komdigi-royal);
		outline-offset: 2px;
	}

	.internal-page.services-page .svc-hero-title {
		max-width: 18ch;
		margin-top: 0.75rem;
		font-size: clamp(1.875rem, 4.2vw, 3rem);
		line-height: 1.14;
		letter-spacing: -0.035em;
	}

	.internal-page.services-page .svc-title {
		font-size: clamp(1.375rem, 2.4vw, 1.875rem);
		line-height: 1.25;
		letter-spacing: -0.025em;
	}

	.internal-page.services-page .svc-index {
		font-size: 0.75rem;
		font-weight: 650;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-gold-accessible);
		font-variant-numeric: tabular-nums;
	}

	.internal-page.services-page .svc-cta-title {
		color: #ffffff;
		font-size: clamp(1.375rem, 2.4vw, 1.875rem);
		font-weight: 600;
		line-height: 1.25;
		letter-spacing: -0.025em;
	}

	/* Sticky rail tepat di bawah Navbar global (68px < 1280px, 78px >= 1280px) */
	.internal-page.services-page .svc-subnav {
		position: sticky;
		top: 68px;
		z-index: 20;
	}

	.internal-page.services-page .svc-section {
		scroll-margin-top: 8.25rem;
	}

	@media (min-width: 1280px) {
		.internal-page.services-page .svc-subnav {
			top: 78px;
		}
		.internal-page.services-page .svc-section {
			scroll-margin-top: 9rem;
		}
	}

	/* Rail horizontal tanpa scrollbar + edge-fade */
	.svc-rail {
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
	}

	.svc-rail::-webkit-scrollbar {
		display: none;
	}

	.svc-rail[data-fade-right='true'] {
		-webkit-mask-image: linear-gradient(to right, black 0%, black 88%, transparent 100%);
		mask-image: linear-gradient(to right, black 0%, black 88%, transparent 100%);
	}

	.svc-rail[data-fade-left='true'][data-fade-right='false'] {
		-webkit-mask-image: linear-gradient(to right, transparent 0%, black 12%, black 100%);
		mask-image: linear-gradient(to right, transparent 0%, black 12%, black 100%);
	}

	.svc-rail[data-fade-left='true'][data-fade-right='true'] {
		-webkit-mask-image: linear-gradient(
			to right,
			transparent 0%,
			black 12%,
			black 88%,
			transparent 100%
		);
		mask-image: linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%);
	}

	.internal-page.services-page .svc-rail-link {
		color: var(--color-ink-muted);
		border-bottom: 2px solid transparent;
		transition:
			color var(--duration-fast) var(--ease-standard),
			border-color var(--duration-fast) var(--ease-standard);
	}

	.internal-page.services-page .svc-rail-link:hover {
		color: var(--color-ink-primary);
	}

	.internal-page.services-page .svc-rail-link[data-active='true'] {
		color: var(--color-ink-primary);
		font-weight: 600;
		border-bottom-color: var(--color-institutional-gold);
	}

	/* Kartu Katalog & Kartu Portal (flat, minimal, hover lift halus) */
	.internal-page.services-page .svc-card,
	.internal-page.services-page .svc-portal-card {
		display: flex;
		min-width: 0;
		flex-direction: column;
		border-radius: var(--radius-lg);
		border: 1px solid var(--color-border-subtle);
		background: #ffffff;
		padding: 1.25rem;
		cursor: pointer;
		transition:
			border-color var(--duration-fast) var(--ease-standard),
			box-shadow var(--duration-fast) var(--ease-standard),
			transform var(--duration-fast) var(--ease-enter);
	}

	.internal-page.services-page .svc-card {
		border-top-width: 2px;
	}

	@media (hover: hover) {
		.internal-page.services-page .svc-card:hover {
			border-color: var(--color-komdigi-royal);
			border-top-color: var(--color-institutional-gold);
			box-shadow: 0 10px 24px -16px rgba(16, 47, 70, 0.24);
			transform: translateY(-2px);
		}

		.internal-page.services-page .svc-portal-card:hover {
			border-color: var(--color-komdigi-royal);
			box-shadow: 0 10px 24px -16px rgba(16, 47, 70, 0.2);
			transform: translateY(-2px);
		}
	}
</style>