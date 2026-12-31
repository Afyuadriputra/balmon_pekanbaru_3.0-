<script lang="ts">
	import '$lib/internal.css';
	import { browser } from '$app/environment';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import {
		ArrowRight, ArrowUp, ClipboardCheck, ExternalLink, FileBarChart2,
		FileSearch, FolderOpen, ImageOff, Scale, Search, X
	} from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';
	import type { PublicDocument } from '$lib/types/public-information';
	import type { PageProps } from './$types';

	const MEDIA = {
		hero: {
			src: '/images/public-information/gen-ip01.webp',
			ratio: '24:10',
			alt: 'Si Nopal dan Cute Girl menjelajahi arsip digital untuk menemukan dokumen informasi publik.'
		},
		reg: {
			src: '/images/public-information/gen-ip02.webp',
			ratio: '16:9',
			alt: 'Si Nopal menggunakan analogi jalur lalu lintas untuk menjelaskan pengaturan spektrum frekuensi berbagai layanan komunikasi.'
		},
		lap: {
			src: '/images/public-information/gen-ip03.webp',
			ratio: '16:9',
			alt: 'Si Nopal dan Cute Girl mempelajari dokumen laporan kinerja sebagai ilustrasi transparansi dan akuntabilitas instansi.'
		},
		hierarchy: {
			src: '/images/public-information/gen-ip04.webp',
			ratio: '16:9',
			alt: 'Si Nopal mendaki tiga tingkatan dokumen yang menggambarkan hubungan sederhana antara UU, PP, dan Permen.'
		},
		ppid: {
			src: '/images/public-information/gen-ip05.webp',
			ratio: '16:10',
			alt: 'Si Nopal mengajukan permohonan informasi publik melalui laptop dari rumah.'
		}
	} as const;

	const CATEGORIES = [
		{ id: 'semua', label: 'Semua' }, { id: 'regulasi', label: 'Regulasi' },
		{ id: 'layanan', label: 'Standar Layanan' }, { id: 'laporan', label: 'Laporan' }
	] as const;
	const SUGGESTIONS = ['frekuensi', '2026', 'PP 46', 'LAKIP'] as const;
	const RAIL = [
		{ id: 'ringkasan', label: 'Ringkasan' }, { id: 'sorotan', label: 'Sorotan' },
		{ id: 'dokumen-title', label: 'Dokumen' }, { id: 'ppid-cta-title', label: 'PPID' }
	] as const;

	type MediaKey = keyof typeof MEDIA;
	type CategoryId = (typeof CATEGORIES)[number]['id'];
	type SortMode = 'terbaru' | 'terlama' | 'judul';

	let { data }: PageProps = $props();
	let query = $state('');
	let lastUrlQ = '';
	let sortBy = $state<SortMode>('terbaru');
	let failed = $state<Partial<Record<MediaKey, boolean>>>({});
	let docked = $state(false);
	let progress = $state(0);
	let activeRail = $state<string>(RAIL[0].id);

	const isCat = (v: string | null): v is CategoryId => CATEGORIES.some((c) => c.id === v);
	const isSafe = (u?: string | null) => Boolean(u && /^https?:\/\/\S+$/i.test(u.trim()));
	const isDrive = (u: string) => /drive\.google\.com/i.test(u);
	const yrNum = (y: string) => Number.parseInt(y, 10) || 0;

	const selected = $derived.by<CategoryId>(() => {
		if (!browser) return 'semua';
		const c = page.url.searchParams.get('kategori');
		return isCat(c) ? c : 'semua';
	});

	$effect(() => {
		if (!browser) return;
		const uq = page.url.searchParams.get('q') ?? '';
		if (uq !== lastUrlQ) { lastUrlQ = uq; query = uq; }
	});

	$effect(() => {
		if (!browser) return;
		let raf = 0;
		const sync = () => {
			raf = 0;
			const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
			docked = window.scrollY > 340;
			progress = Math.min(1, Math.max(0, window.scrollY / max));
			let cur: string = RAIL[0].id;
			for (const r of RAIL) {
				const el = document.getElementById(r.id);
				if (el && el.getBoundingClientRect().top <= 160) cur = r.id;
			}
			activeRail = cur;
		};
		const onScroll = () => (raf ||= requestAnimationFrame(sync));
		sync();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		return () => {
			if (raf) cancelAnimationFrame(raf);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});

	const countOf = (id: CategoryId) =>
		id === 'semua' ? data.documents.length : data.documents.filter((d) => d.category === id).length;

	const yearRange = $derived.by(() => {
		const yrs = data.documents.map((d) => yrNum(d.year)).filter((n) => n > 0);
		return yrs.length ? `${Math.min(...yrs)}–${Math.max(...yrs)}` : '';
	});

	const urlCounts = $derived.by(() => {
		const map = new Map<string, number>();
		for (const d of data.documents) map.set(d.source.url, (map.get(d.source.url) ?? 0) + 1);
		return map;
	});

	const spotlightReg = $derived(
		[...data.documents].filter((d) => d.category === 'regulasi').sort((a, b) => yrNum(b.year) - yrNum(a.year))[0] ?? null
	);
	const spotlightLap = $derived(
		[...data.documents].filter((d) => d.category === 'laporan').sort((a, b) => yrNum(b.year) - yrNum(a.year))[0] ?? null
	);

	const normQ = $derived(query.trim().toLocaleLowerCase('id-ID'));
	const results = $derived.by(() => {
		const list = data.documents.filter((d) => {
			if (selected !== 'semua' && d.category !== selected) return false;
			if (!normQ) return true;
			const hay = [d.title, d.number ?? '', d.description, d.year, d.source.label, d.source.publisher]
				.join(' ').toLocaleLowerCase('id-ID');
			return hay.includes(normQ);
		});
		return [...list].sort((a, b) => {
			if (sortBy === 'judul') return a.title.localeCompare(b.title, 'id');
			return sortBy === 'terlama'
				? yrNum(a.year) - yrNum(b.year) || a.title.localeCompare(b.title, 'id')
				: yrNum(b.year) - yrNum(a.year) || a.title.localeCompare(b.title, 'id');
		});
	});

	function categoryUrl(id: CategoryId, qVal = query): string {
		const p = new URLSearchParams();
		if (id !== 'semua') p.set('kategori', id);
		if (qVal.trim()) p.set('q', qVal.trim());
		return `/informasi-publik${p.size ? `?${p}` : ''}`;
	}

	function applySearch(e?: SubmitEvent) {
		e?.preventDefault();
		lastUrlQ = query.trim();
		goto(categoryUrl(selected), { replaceState: true, noScroll: true, keepFocus: true });
	}

	function resetAll() {
		query = ''; lastUrlQ = '';
		goto('/informasi-publik', { replaceState: true, noScroll: true });
	}

	const docLabel = (d: PublicDocument) =>
		d.id === 'layanan-sosialisasi-2026' ? 'Materi Sosialisasi'
			: d.category === 'layanan' ? 'Standar Layanan'
				: d.category === 'regulasi' ? 'Regulasi' : 'Laporan';

	const docBadgeCls = (d: PublicDocument) =>
		d.category === 'regulasi' ? 'bg-surface-soft text-komdigi-link'
			: d.category === 'layanan' ? 'bg-surface-gold-soft text-gold-accessible'
				: 'bg-surface-ice text-primary-navy';

	const docAction = (d: PublicDocument) =>
		isDrive(d.source.url) ? 'Folder Drive'
			: d.category === 'laporan' ? 'Arsip LAKIP' : 'Sumber resmi';

	const docIcon = (d: PublicDocument) =>
		isDrive(d.source.url) ? FolderOpen
			: d.category === 'regulasi' ? Scale
				: d.category === 'laporan' ? FileBarChart2 : ClipboardCheck;

	function scrollToTop() {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
	}
</script>

<svelte:head>
	<title>Informasi Publik | {INSTITUTION_IDENTITY.shortName}</title>
	<meta name="description" content={data.info.description} />
</svelte:head>

{#snippet artSvg(key: MediaKey)}
	{#if key === 'hero'}
		<svg viewBox="0 0 960 400" class="size-full" aria-hidden="true">
			<rect width="960" height="400" fill="#EDF4F8" />
			<rect x="60" y="130" width="210" height="220" rx="8" fill="#FFFFFF" stroke="#DCE7EE" stroke-width="2" />
			<rect x="300" y="90" width="360" height="260" rx="10" fill="#FFFFFF" stroke="#B9D5E7" stroke-width="2" />
			<rect x="690" y="130" width="210" height="220" rx="8" fill="#FFFFFF" stroke="#DCE7EE" stroke-width="2" />
			<g fill="#102F46" opacity="0.14"><rect x="92" y="165" width="26" height="150" rx="3" /><rect x="132" y="190" width="26" height="125" rx="3" /><rect x="172" y="160" width="26" height="155" rx="3" /><rect x="722" y="175" width="26" height="140" rx="3" /><rect x="762" y="155" width="26" height="160" rx="3" /></g>
			<path d="M350 250 Q420 170 480 225 T610 185" fill="none" stroke="#006FB4" stroke-width="4" stroke-linecap="round" />
			<circle cx="480" cy="225" r="9" fill="#C7942F" />
			<rect x="350" y="290" width="260" height="10" rx="5" fill="#EAF3FA" />
		</svg>
	{:else if key === 'reg'}
		<svg viewBox="0 0 480 270" class="size-full" aria-hidden="true">
			<rect width="480" height="270" fill="#EAF3FA" />
			<rect x="36" y="48" width="408" height="32" rx="16" fill="#102F46" opacity="0.9" />
			<rect x="36" y="96" width="360" height="32" rx="16" fill="#006FB4" />
			<rect x="36" y="144" width="300" height="32" rx="16" fill="#58C7F4" />
			<rect x="36" y="192" width="220" height="32" rx="16" fill="#C7942F" />
		</svg>
	{:else if key === 'lap'}
		<svg viewBox="0 0 480 270" class="size-full" aria-hidden="true">
			<rect width="480" height="270" fill="#F8FBFD" />
			<rect x="70" y="42" width="340" height="186" rx="12" fill="#FFFFFF" stroke="#DCE7EE" stroke-width="2" />
			<g fill="#EAF3FA"><rect x="108" y="146" width="36" height="52" rx="4" /><rect x="162" y="118" width="36" height="80" rx="4" /></g>
			<rect x="216" y="94" width="36" height="104" rx="4" fill="#006FB4" />
			<rect x="270" y="72" width="36" height="126" rx="4" fill="#102F46" />
			<circle cx="352" cy="98" r="24" fill="#FAF5EB" stroke="#C7942F" stroke-width="3" />
			<path d="M342 98 l7 7 14-14" fill="none" stroke="#936611" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
	{:else if key === 'hierarchy'}
		<svg viewBox="0 0 480 270" class="size-full" aria-hidden="true">
			<rect width="480" height="270" fill="#F8FBFD" />
			<rect x="168" y="46" width="144" height="44" rx="8" fill="#006FB4" />
			<rect x="120" y="112" width="240" height="44" rx="8" fill="#174F82" />
			<rect x="64" y="178" width="352" height="46" rx="8" fill="#102F46" />
			<g stroke="#C7942F" stroke-width="2.5"><line x1="240" y1="90" x2="240" y2="112" /><line x1="240" y1="156" x2="240" y2="178" /></g>
		</svg>
	{:else}
		<svg viewBox="0 0 480 300" class="size-full" aria-hidden="true">
			<rect width="480" height="300" fill="#071F33" />
			<rect x="285" y="64" width="132" height="172" rx="12" fill="none" stroke="#58C7F4" stroke-width="2.5" opacity="0.65" />
			<path d="M76 196 L274 114 L188 228 L168 178 Z" fill="#006FB4" opacity="0.92" />
			<path d="M76 196 L274 114 L168 178 Z" fill="#F1C972" opacity="0.9" />
			<line x1="286" y1="114" x2="365" y2="114" stroke="#58C7F4" stroke-width="2" stroke-dasharray="5 5" opacity="0.7" />
		</svg>
	{/if}
{/snippet}

{#snippet mediaFrame(key: MediaKey, cls: string, eager = false)}
	{@const m = MEDIA[key]}
	<div class={['relative w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-ice', cls]}>
		{#if m.src && !failed[key]}
			<img
				src={m.src} alt={m.alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
				fetchpriority={eager ? 'high' : undefined}
				onerror={() => (failed[key] = true)}
				class="ip-photo size-full object-cover object-center"
			/>
		{:else if failed[key]}
			<div class="flex size-full flex-col items-center justify-center gap-1.5 bg-surface-soft text-ink-muted" role="img" aria-label={m.alt}>
				<ImageOff size={22} strokeWidth={1.75} class="text-komdigi-blue" aria-hidden="true" />
				<span class="text-xs font-semibold text-primary-navy">Visual belum tersedia</span>
				<span class="text-xs tabular-nums">{m.ratio}</span>
			</div>
		{:else}
			<div class="size-full" role="img" aria-label={m.alt}>{@render artSvg(key)}</div>
		{/if}
	</div>
{/snippet}

<div class="internal-page ip-page antialiased">
	<!-- 01. HERO & CORPUS SUMMARY -->
	<header id="ringkasan" class="border-b border-border-subtle bg-background pt-6 pb-8 sm:pt-8 sm:pb-10">
		<div class="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6 lg:px-8">
			<nav aria-label="Jejak halaman" class="breadcrumb-nav">
				<a href="/">Beranda</a><span aria-hidden="true">/</span><span aria-current="page">Informasi Publik</span>
			</nav>
			<div class="max-w-3xl space-y-3">
				<p class="ip-kicker flex items-center gap-2.5">
					<span class="h-0.5 w-6 rounded-full bg-institutional-gold" aria-hidden="true"></span>
					<span>{data.info.eyebrow}</span>
				</p>
				<h1 class="ip-hero-title">{data.info.title}</h1>
				<p class="text-sm leading-relaxed text-ink-body sm:text-base">{data.info.description}</p>
			</div>
			{@render mediaFrame('hero', 'aspect-[16/10] sm:aspect-[24/10] sm:max-h-[400px]', true)}
			<dl class="grid grid-cols-2 gap-6 border-t border-border-subtle pt-6 sm:grid-cols-4">
				<div><dt class="ip-stat-lbl">Dokumen Resmi</dt><dd class="ip-stat-val tabular-nums">{countOf('semua')}</dd></div>
				<div><dt class="ip-stat-lbl">Regulasi</dt><dd class="ip-stat-val tabular-nums">{countOf('regulasi')}</dd></div>
				<div><dt class="ip-stat-lbl">Standar &amp; Materi</dt><dd class="ip-stat-val tabular-nums">{countOf('layanan')}</dd></div>
				<div>
					<dt class="ip-stat-lbl">Laporan Kinerja</dt>
					<dd class="ip-stat-val tabular-nums">{countOf('laporan')} {#if yearRange}<span class="text-xs font-medium text-ink-muted">({yearRange})</span>{/if}</dd>
				</div>
			</dl>
		</div>
	</header>

	<!-- 02. SPOTLIGHT DOKUMEN TERBARU -->
	{#if spotlightReg || spotlightLap}
		<section id="sorotan" aria-labelledby="sorotan-title" class="border-b border-border-subtle bg-section-bg py-10 sm:py-14">
			<div class="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6 lg:px-8">
				<div>
					<p class="ip-kicker">Sorotan</p>
					<h2 id="sorotan-title" class="ip-title mt-1">Dokumen Terbaru &amp; Acuan Utama</h2>
				</div>
				<div class="grid grid-cols-1 gap-5 md:grid-cols-2">
					{#each [
						...(spotlightReg ? [{ d: spotlightReg, key: 'reg' as MediaKey }] : []),
						...(spotlightLap ? [{ d: spotlightLap, key: 'lap' as MediaKey }] : [])
					] as item (item.d.id)}
						{@const safe = isSafe(item.d.source.url)}
						<article class="group flex flex-col gap-4 rounded-2xl border border-border-subtle bg-background p-5 transition-colors hover:border-komdigi-blue/50">
							{@render mediaFrame(item.key, 'aspect-video')}
							<div class="flex flex-1 flex-col gap-2">
								<div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
									<span class={['rounded-full px-2.5 py-0.5', docBadgeCls(item.d)]}>{docLabel(item.d)}</span>
									<span class="text-ink-muted tabular-nums">{item.d.year}</span>
									{#if item.d.number}<span class="text-ink-muted">· {item.d.number}</span>{/if}
								</div>
								<h3 class="ip-card-title text-pretty">{item.d.title}</h3>
								<p class="text-xs text-ink-muted">{item.d.source.label} · {item.d.source.publisher}</p>
								{#if safe}
									<a
										href={item.d.source.url} target="_blank" rel="noopener noreferrer"
										class="mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-semibold text-komdigi-link underline-offset-4 hover:underline"
									>
										<span>{docAction(item.d)}</span><ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
										<span class="sr-only">: {item.d.title} (buka di tab baru)</span>
									</a>
								{/if}
							</div>
						</article>
					{/each}
				</div>
			</div>
		</section>
	{/if}

	<!-- 03. REGISTRY EXPLORER (4 Sticky Controls / 8 Open Hairline Ledger) -->
	<section aria-labelledby="dokumen-title" class="border-b border-border-subtle bg-background py-12 sm:py-16">
		<div class="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
			<aside class="space-y-6 lg:sticky lg:top-24 lg:col-span-4 xl:top-28">
				<div class="space-y-2">
					<p class="ip-kicker">Dokumen Publik</p>
					<h2 id="dokumen-title" class="ip-title">Temukan informasi yang Anda butuhkan</h2>
					<p class="text-sm leading-relaxed text-ink-body">Cari berdasarkan judul, nomor peraturan, kata kunci, sumber, atau tahun terbit.</p>
				</div>

				<form action="/informasi-publik" method="GET" role="search" onsubmit={applySearch} class="space-y-3">
					<label for="document-search" class="sr-only">Cari dokumen publik</label>
					<div class="relative flex items-center">
						<Search size={17} strokeWidth={1.75} class="pointer-events-none absolute left-3.5 text-ink-muted" aria-hidden="true" />
						<input
							id="document-search" name="q" type="search" bind:value={query} autocomplete="off"
							placeholder="Contoh: frekuensi, 2026, PP 46…"
							onkeydown={(e) => { if (e.key === 'Escape' && (query || selected !== 'semua')) { e.stopPropagation(); resetAll(); } }}
							class="min-h-12 w-full rounded-lg border border-border-subtle bg-section-bg pr-12 pl-11 text-sm text-primary-navy placeholder:text-ink-muted focus:border-komdigi-royal focus:bg-background focus:outline-none"
						/>
						{#if query}
							<button type="button" onclick={() => { query = ''; lastUrlQ = ''; goto(categoryUrl(selected, ''), { replaceState: true, noScroll: true, keepFocus: true }); }} aria-label="Hapus pencarian" class="absolute right-0 grid size-11 cursor-pointer place-items-center text-ink-muted hover:text-primary-navy">
								<X size={16} strokeWidth={1.75} aria-hidden="true" />
							</button>
						{/if}
					</div>
					{#if selected !== 'semua'}<input type="hidden" name="kategori" value={selected} />{/if}
					<Button type="submit" class="min-h-11 w-full rounded-full bg-komdigi-navy-mid px-5 text-xs font-semibold text-white normal-case shadow-none hover:bg-primary-navy sm:w-auto">Cari dokumen</Button>
				</form>

				<nav aria-label="Kategori dokumen" class="space-y-2.5">
					<p class="ip-subhead">Kategori</p>
					<div class="ip-rail -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
						{#each CATEGORIES as cat (cat.id)}
							{@const active = selected === cat.id}
							<a
								href={categoryUrl(cat.id)} data-sveltekit-noscroll data-sveltekit-replacestate
								aria-current={active ? 'page' : undefined}
								class={[
									'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition-colors duration-160',
									active ? 'border-primary-navy bg-primary-navy text-white' : 'border-border-subtle bg-section-bg text-primary-navy hover:border-komdigi-blue hover:text-komdigi-link'
								]}
							>
								<span>{cat.label}</span><span class="tabular-nums opacity-80">({countOf(cat.id)})</span>
							</a>
						{/each}
					</div>
				</nav>

				<figure class="space-y-2 rounded-2xl border border-border-subtle bg-section-bg p-3.5">
					{@render mediaFrame('hierarchy', 'aspect-video')}
					<figcaption class="px-1 text-xs leading-relaxed text-ink-muted">
						<strong class="font-semibold text-primary-navy">Hierarki Regulasi:</strong> UU → PP → Permen
					</figcaption>
				</figure>
			</aside>

			<div class="min-w-0 lg:col-span-8">
				<div class="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
					<p class="text-base font-bold text-primary-navy tabular-nums sm:text-lg" role="status" aria-live="polite">
						{results.length} dokumen ditemukan
					</p>
					<div class="flex flex-wrap items-center gap-3">
						<label class="flex items-center gap-2 text-xs font-semibold text-ink-muted">
							<span>Urutkan</span>
							<select bind:value={sortBy} class="min-h-11 rounded-lg border border-border-subtle bg-section-bg px-3 text-xs font-semibold text-primary-navy focus:border-komdigi-royal focus:outline-none">
								<option value="terbaru">Terbaru</option>
								<option value="terlama">Terlama</option>
								<option value="judul">Judul A–Z</option>
							</select>
						</label>
						{#if selected !== 'semua' || query}
							<a href="/informasi-publik" onclick={resetAll} class="inline-flex min-h-11 items-center text-xs font-semibold text-komdigi-link underline-offset-4 hover:underline">Reset pencarian</a>
						{/if}
					</div>
				</div>

				{#if results.length}
					<div class="divide-y divide-border-subtle border-b border-border-subtle">
						{#each results as doc (doc.id)}
							{@const Icon = docIcon(doc)}
							{@const shared = (urlCounts.get(doc.source.url) ?? 0) > 1}
							<article class="group grid grid-cols-1 gap-4 py-6 transition-colors hover:bg-section-bg/70 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6 sm:px-2">
								<div class="flex min-w-0 items-start gap-3.5">
									<span class="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-surface-ice text-komdigi-royal" aria-hidden="true">
										<Icon size={18} strokeWidth={1.75} />
									</span>
									<div class="min-w-0 space-y-2">
										<div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
											<span class={['rounded-full px-2.5 py-0.5', docBadgeCls(doc)]}>{docLabel(doc)}</span>
											{#if doc.year && doc.year !== '—'}<span class="text-ink-muted tabular-nums">{doc.year}</span>{/if}
											{#if doc.number}<span class="text-ink-muted">· {doc.number}</span>{/if}
										</div>
										<h3 class="ip-card-title text-pretty">{doc.title}</h3>
										<p class="max-w-[62ch] text-sm leading-relaxed text-ink-body">{doc.description}</p>
										<p class="text-xs text-ink-muted">
											<span class="font-semibold text-primary-navy">{doc.source.label}</span> · {doc.source.publisher}
											{#if shared}<span class="ml-1.5 inline-block rounded bg-surface-ice px-2 py-0.5 text-[0.6875rem] font-medium text-ink-muted">Arsip gabungan</span>{/if}
										</p>
									</div>
								</div>
								<div class="flex shrink-0 flex-wrap items-start gap-3 pl-13 sm:flex-col sm:items-end sm:pl-0">
									{#if isSafe(doc.source.url)}
										<a href={doc.source.url} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-komdigi-link underline-offset-4 hover:underline">
											<span>{docAction(doc)}</span><ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
											<span class="sr-only">: {doc.title} (buka di tab baru)</span>
										</a>
									{/if}
									{#if isSafe(doc.fileUrl)}
										<a href={doc.fileUrl} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-primary-navy underline underline-offset-4 hover:text-komdigi-blue">
											Buka dokumen<span class="sr-only"> {doc.title} (buka di tab baru)</span>
										</a>
									{/if}
								</div>
							</article>
						{/each}
					</div>
				{:else}
					<div class="flex min-h-72 flex-col items-start justify-center gap-3 border-b border-border-subtle py-12">
						<FileSearch size={30} strokeWidth={1.6} class="text-ink-muted" aria-hidden="true" />
						<h3 class="ip-card-title">Dokumen tidak ditemukan</h3>
						<p class="max-w-md text-sm text-ink-body">Coba kata kunci lain atau tampilkan kembali seluruh kategori.</p>
						<div class="flex flex-wrap gap-2 pt-1">
							{#each SUGGESTIONS as term (term)}
								<button type="button" onclick={() => { query = term; applySearch(); }} class="min-h-11 cursor-pointer rounded-full border border-border-subtle bg-section-bg px-3.5 text-xs font-semibold text-primary-navy hover:border-komdigi-blue">{term}</button>
							{/each}
						</div>
						<a href="/informasi-publik" onclick={resetAll} class="mt-2 inline-flex min-h-11 items-center rounded-full bg-primary-navy px-5 text-xs font-semibold text-white hover:bg-komdigi-navy-mid">Tampilkan semua dokumen</a>
					</div>
				{/if}
			</div>
		</div>
	</section>

	<!-- 04. PPID ROUTING BANNER -->
	<section aria-labelledby="ppid-cta-title" class="bg-section-bg py-12 sm:py-16">
		<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
			<aside class="dark-card grid grid-cols-1 items-center gap-8 rounded-2xl bg-primary-navy p-6 text-white sm:p-8 lg:grid-cols-12 lg:p-12">
				<div class="space-y-3 lg:col-span-7">
					<p class="text-xs font-semibold tracking-[0.08em] text-[#F1C972] uppercase">Permohonan Informasi</p>
					<h2 id="ppid-cta-title" class="cta-title">Informasi yang Anda cari belum tersedia?</h2>
					<p class="cta-copy max-w-xl text-sm leading-relaxed sm:text-base">Gunakan layanan PPID untuk mengakses mekanisme resmi permintaan informasi publik.</p>
					<Button href="/informasi-publik/ppid" class="mt-2 min-h-12 w-full rounded-full bg-white px-7 text-xs font-semibold text-primary-navy normal-case shadow-none hover:bg-surface-soft sm:w-fit">
						<span>Lihat layanan PPID</span><ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
					</Button>
				</div>
				<div class="lg:col-span-5">{@render mediaFrame('ppid', 'aspect-[16/10] border-white/15')}</div>
			</aside>
		</div>
	</section>

	<!-- MINI TICK-RAIL (desktop lg+, non-obstructive) -->
	<nav aria-label="Navigasi cepat halaman" data-docked={docked} inert={!docked} class="ip-side-nav">
		<span class="side-track" aria-hidden="true"><span class="side-fill" style={`transform: scaleY(${progress})`}></span></span>
		{#each RAIL as item (item.id)}
			<a href={`#${item.id}`} data-active={activeRail === item.id} class="side-link">
				<span class="side-label">{item.label}</span>
				<span class="side-tick-wrap" aria-hidden="true"><span class="side-tick"></span></span>
			</a>
		{/each}
		<button type="button" onclick={scrollToTop} aria-label="Kembali ke atas" class="side-top-btn">
			<span class="side-label">Ke atas</span>
			<span class="side-tick-wrap" aria-hidden="true"><ArrowUp size={13} strokeWidth={2} /></span>
		</button>
	</nav>
</div>

<style>
	.internal-page.ip-page { padding: 0; background: var(--color-background); }
	.internal-page.ip-page .ip-hero-title { margin-top: 0; font-size: clamp(1.9rem, 4.4vw, 3.25rem); font-weight: 700; line-height: 1.08; letter-spacing: -0.04em; color: var(--color-primary-navy); }
	.internal-page.ip-page .ip-title { font-size: clamp(1.375rem, 2.6vw, 1.9rem); font-weight: 700; line-height: 1.18; letter-spacing: -0.03em; color: var(--color-primary-navy); }
	.internal-page.ip-page .ip-card-title { font-size: 1rem; font-weight: 700; line-height: 1.38; color: var(--color-primary-navy); }
	.internal-page.ip-page .ip-kicker, .internal-page.ip-page .ip-subhead { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-gold-accessible); }
	.internal-page.ip-page .ip-subhead { color: var(--color-ink-muted); }
	.ip-stat-lbl { font-size: 0.75rem; font-weight: 600; color: var(--color-ink-muted); }
	.ip-stat-val { margin-top: 0.25rem; font-size: clamp(1.375rem, 2.5vw, 1.875rem); font-weight: 700; line-height: 1.1; color: var(--color-primary-navy); }
	.internal-page.ip-page .dark-card h2.cta-title { color: #fff; font-size: clamp(1.375rem, 2.6vw, 2rem); font-weight: 700; line-height: 1.2; letter-spacing: -0.025em; }
.internal-page.ip-page .dark-card p.cta-copy {
		color: #cbd8e3;
	}
	.internal-page.ip-page :is(a, button, input, select):focus-visible {
		outline: 2px solid var(--color-komdigi-royal);
		outline-offset: 2px;
	}
	.internal-page.ip-page .dark-card :global(a:focus-visible),
	.internal-page.ip-page .dark-card :global(button:focus-visible) {
		outline: 2px solid #fff;
		outline-offset: 2px;
	}
	.ip-rail { scrollbar-width: none; -webkit-overflow-scrolling: touch; }
	.ip-rail::-webkit-scrollbar { display: none; }
	.ip-photo { transition: transform 300ms var(--ease-enter); }
	@media (hover: hover) { .ip-photo:hover { transform: scale(1.015); } }
	.ip-side-nav { position: fixed; right: 0.5rem; top: 50%; z-index: 30; display: none; flex-direction: column; width: 2rem; overflow: hidden; border-radius: 1rem; border: 1px solid transparent; background: rgba(255,255,255,0.72); backdrop-filter: blur(8px); opacity: 0; visibility: hidden; pointer-events: none; transform: translate3d(0.75rem, -50%, 0); transition: opacity 220ms var(--ease-enter), transform 220ms var(--ease-enter), width 220ms var(--ease-enter), border-color 180ms var(--ease-standard), visibility 0s linear 220ms; }
	@media (min-width: 1024px) { .ip-side-nav { display: flex; } }
	.ip-side-nav[data-docked='true'] { opacity: 0.78; visibility: visible; pointer-events: auto; transform: translate3d(0, -50%, 0); transition: opacity 220ms var(--ease-enter), transform 220ms var(--ease-enter), width 220ms var(--ease-enter), border-color 180ms var(--ease-standard), visibility 0s linear 0s; }
	.ip-side-nav:is(:hover, :focus-within) { width: 10.5rem; opacity: 1; border-color: var(--color-border-subtle); background: rgba(255,255,255,0.96); box-shadow: 0 12px 28px -18px rgba(16,47,70,0.28); }
	.side-track { position: absolute; top: 0.75rem; right: 0; bottom: 0.75rem; width: 2px; background: var(--color-border-light); pointer-events: none; }
	.side-fill { display: block; width: 100%; height: 100%; background: var(--color-institutional-gold); transform-origin: top center; }
	.internal-page.ip-page .side-link, .side-top-btn { display: flex; min-height: 2.75rem; align-items: center; justify-content: flex-end; color: var(--color-ink-muted); cursor: pointer; }
	.internal-page.ip-page .side-link:hover, .side-top-btn:hover { background: var(--color-surface-ice); color: var(--color-primary-navy); }
	.internal-page.ip-page .side-link[data-active='true'] { color: var(--color-primary-navy); font-weight: 700; }
	.side-label { flex: 1; padding-left: 0.75rem; text-align: right; font-size: 0.75rem; white-space: nowrap; opacity: 0; transform: translateX(4px); pointer-events: none; transition: opacity 160ms var(--ease-standard), transform 180ms var(--ease-enter); }
	.ip-side-nav:is(:hover, :focus-within) .side-label { opacity: 1; transform: translateX(0); }
	.side-tick-wrap { display: inline-flex; flex-shrink: 0; width: 2rem; align-items: center; justify-content: center; }
	.side-tick { height: 2px; width: 0.5rem; border-radius: 9999px; background: #9ab1c1; transition: width 180ms var(--ease-enter), background-color 160ms var(--ease-standard); }
	.side-link[data-active='true'] .side-tick { width: 1rem; background: var(--color-institutional-gold); }
	.side-top-btn { border-top: 1px solid var(--color-border-light); }
	@media (prefers-reduced-motion: reduce) { .ip-photo, .ip-side-nav, .side-label, .side-tick { transition: none !important; transform: none !important; } }
	@media print { .ip-side-nav { display: none !important; } }
</style>
