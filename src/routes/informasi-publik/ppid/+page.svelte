<script lang="ts">
	import '$lib/internal.css';
	import {
		ArrowDown, ArrowLeft, ArrowRight, Check, Copy,
		ExternalLink, ImageOff, Mail, MapPin, Phone
	} from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';
	import type { PageProps } from './$types';

	const MEDIA = {
		hero: {
			src: '/images/public-information/gen-ip06.webp',
			ratio: '21:9',
			alt: 'Si Nopal dan Cute Girl berkonsultasi dengan petugas layanan untuk memahami permohonan informasi publik.'
		},
		flow: {
			src: '/images/public-information/gen-ip07.webp',
			ratio: '16:9',
			alt: 'Komik tiga tahap Si Nopal mengakses portal PPID, melengkapi permohonan, dan memilih cara menerima informasi.'
		},
		map: {
			src: '/images/public-information/gen-ip08.webp',
			ratio: '4:3',
			alt: 'Si Nopal dan Cute Girl memahami perbedaan layanan PPID Pusat di Jakarta dan desk layanan Balmon Pekanbaru.'
		}
	} as const;

	type MediaKey = keyof typeof MEDIA;
	let { data }: PageProps = $props();
	const ppid = $derived(data.ppid);
	const phoneHref = $derived(`tel:${ppid.contact.phone.replace(/[^\d+]/g, '')}`);
	const isSafe = (u?: string | null) => Boolean(u && /^https?:\/\/\S+$/i.test(u.trim()));
	const sourceSafe = $derived(isSafe(ppid.source.url));

	let failed = $state<Partial<Record<MediaKey, boolean>>>({});
	let copyState = $state<{ key: string; status: 'copied' | 'error' } | null>(null);
	let timer: ReturnType<typeof setTimeout> | undefined;
	$effect(() => () => clearTimeout(timer));

	async function copyText(key: string, val: string) {
		clearTimeout(timer);
		try {
			if (!navigator.clipboard?.writeText) throw new Error('unavailable');
			await navigator.clipboard.writeText(val);
			copyState = { key, status: 'copied' };
		} catch {
			copyState = { key, status: 'error' };
		}
		timer = setTimeout(() => (copyState = null), 1800);
	}

	const copyCls = (k: string) =>
		copyState?.key === k && copyState.status === 'copied'
			? 'border-komdigi-blue bg-komdigi-blue text-white'
			: copyState?.key === k && copyState.status === 'error'
				? 'border-alert-red bg-[#FFF0EE] text-alert-red'
				: 'border-border-subtle bg-background text-primary-navy hover:border-komdigi-blue';
</script>

<svelte:head>
	<title>{ppid.title} | {INSTITUTION_IDENTITY.shortName}</title>
	<meta name="description" content={ppid.description} />
</svelte:head>

{#snippet artSvg(key: MediaKey)}
	{#if key === 'hero'}
		<svg viewBox="0 0 960 380" class="size-full" aria-hidden="true">
			<rect width="960" height="380" fill="#EDF4F8" />
			<rect x="80" y="210" width="800" height="110" rx="12" fill="#FFFFFF" stroke="#DCE7EE" stroke-width="2" />
			<rect x="170" y="96" width="220" height="130" rx="10" fill="#FFFFFF" stroke="#B9D5E7" stroke-width="2" />
			<rect x="196" y="122" width="168" height="78" rx="6" fill="#EAF3FA" />
			<circle cx="570" cy="145" r="32" fill="#102F46" />
			<path d="M510 210 C510 175 630 175 630 210 Z" fill="#006FB4" />
			<circle cx="710" cy="152" r="28" fill="#174F82" />
			<path d="M656 210 C656 180 764 180 764 210 Z" fill="#C7942F" />
		</svg>
	{:else if key === 'flow'}
		<svg viewBox="0 0 840 240" class="size-full" aria-hidden="true">
			<rect width="840" height="240" fill="#FFFFFF" />
			<g stroke="#DCE7EE" stroke-width="2" fill="#F8FBFD">
				<rect x="44" y="42" width="210" height="156" rx="14" />
				<rect x="315" y="42" width="210" height="156" rx="14" />
				<rect x="586" y="42" width="210" height="156" rx="14" />
			</g>
			<rect x="94" y="88" width="110" height="64" rx="6" fill="#EAF3FA" stroke="#006FB4" stroke-width="2.5" />
			<g stroke="#102F46" stroke-width="3" stroke-linecap="round"><line x1="365" y1="98" x2="475" y2="98" /><line x1="365" y1="124" x2="455" y2="124" /><line x1="365" y1="150" x2="430" y2="150" /></g>
			<circle cx="691" cy="120" r="32" fill="#FAF5EB" stroke="#C7942F" stroke-width="3" />
			<path d="M676 120 l10 10 21-22" fill="none" stroke="#936611" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
			<g fill="none" stroke="#006FB4" stroke-width="3" stroke-linecap="round"><path d="M266 120 h36 m-9 -8 l9 8 -9 8" /><path d="M537 120 h36 m-9 -8 l9 8 -9 8" /></g>
		</svg>
	{:else}
		<svg viewBox="0 0 480 360" class="size-full" aria-hidden="true">
			<rect width="480" height="360" fill="#EAF3FA" />
			<path d="M40 90 L130 140 L205 220 L185 245 L105 180 L25 115 Z" fill="#FFFFFF" stroke="#B9D5E7" stroke-width="2" />
			<path d="M210 250 L390 255 L430 282 L220 278 Z" fill="#FFFFFF" stroke="#B9D5E7" stroke-width="2" />
			<path d="M126 154 Q205 140 254 252" fill="none" stroke="#102F46" stroke-width="2" stroke-dasharray="6 6" opacity="0.55" />
			<circle cx="126" cy="154" r="16" fill="#006FB4" opacity="0.2" /><circle cx="126" cy="154" r="8" fill="#006FB4" stroke="#FFFFFF" stroke-width="3" />
			<circle cx="254" cy="252" r="16" fill="#C7942F" opacity="0.25" /><circle cx="254" cy="252" r="8" fill="#C7942F" stroke="#FFFFFF" stroke-width="3" />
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
				class={['size-full object-center', key === 'flow' ? 'object-contain' : 'object-cover']}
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

<div class="internal-page ppid-page antialiased">
	<!-- 01. HERO -->
	<header class="border-b border-border-subtle bg-background pt-6 sm:pt-8">
		<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
			<div class="flex flex-wrap items-center justify-between gap-2">
				<nav aria-label="Jejak halaman" class="breadcrumb-nav">
					<a href="/">Beranda</a><span aria-hidden="true">/</span>
					<a href="/informasi-publik">Informasi Publik</a><span aria-hidden="true">/</span>
					<span aria-current="page">PPID</span>
				</nav>
				<a href="/informasi-publik" class="group inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-komdigi-link hover:underline">
					<ArrowLeft size={14} strokeWidth={1.75} class="transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
					Kembali ke Informasi Publik
				</a>
			</div>

			<div class="mt-4 mb-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
				<div class="space-y-3 lg:col-span-8">
					<p class="ppid-kicker flex items-center gap-2.5">
						<span class="h-0.5 w-6 rounded-full bg-institutional-gold" aria-hidden="true"></span>
						<span>{ppid.eyebrow}</span>
					</p>
					<h1 class="ppid-hero-title">{ppid.title}</h1>
					<span class="inline-flex rounded-full bg-surface-gold-soft px-3 py-1 text-xs font-semibold text-gold-accessible">
						Layanan Terpusat · Jakarta (ePPID Daring)
					</span>
					<p class="max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">{ppid.description}</p>
					<p class="text-xs text-ink-muted">Sumber resmi: {ppid.source.label} · {ppid.source.publisher}</p>
				</div>
				<div class="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:justify-end">
					{#if sourceSafe}
						<Button href={ppid.source.url} target="_blank" rel="noopener noreferrer" class="min-h-12 rounded-full bg-komdigi-navy-mid px-6 text-xs font-semibold text-white normal-case shadow-none hover:bg-primary-navy">
							<span>Buka ePPID Komdigi</span><ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
							<span class="sr-only"> (buka di tab baru)</span>
						</Button>
					{/if}
					<a href="#prosedur" class="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-border-subtle px-5 text-xs font-semibold text-primary-navy hover:border-komdigi-blue">
						<span>Lihat prosedur</span><ArrowDown size={14} strokeWidth={1.75} aria-hidden="true" />
					</a>
				</div>
			</div>

			{@render mediaFrame('hero', 'mb-6 aspect-[16/10] sm:aspect-[21/9] sm:max-h-[360px]', true)}

			<nav aria-label="Navigasi bagian PPID" class="flex gap-6 overflow-x-auto border-t border-border-subtle py-1">
				<a href="#prosedur" class="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-ink-body hover:text-komdigi-blue">Prosedur</a>
				<a href="#hak-title" class="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-ink-body hover:text-komdigi-blue">Hak Pemohon</a>
				<a href="#desk" class="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-ink-body hover:text-komdigi-blue">Kontak PPID</a>
			</nav>
		</div>
	</header>

	<!-- 02. PROSEDUR -->
	<section id="prosedur" aria-labelledby="prosedur-title" class="scroll-mt-24 border-b border-border-subtle bg-section-bg py-12 sm:py-16">
		<div class="mx-auto max-w-[1280px] space-y-10 px-4 sm:px-6 lg:px-8">
			{@render mediaFrame('flow', 'aspect-[16/9] sm:aspect-[21/6] sm:max-h-[240px]')}
			<div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
				<header class="space-y-4 lg:col-span-4">
					<p class="ppid-kicker tabular-nums">01 / Permohonan</p>
					<h2 id="prosedur-title" class="ppid-title">Cara mengakses informasi publik</h2>
					<div class="rounded-xl border border-border-subtle bg-background p-4 text-xs leading-relaxed">
						<p class="font-semibold text-ink-muted uppercase">Dasar hukum</p>
						<a href="/informasi-publik?kategori=regulasi&q=UU+14+Tahun+2008" class="mt-1 inline-flex min-h-11 items-center font-semibold text-komdigi-link underline-offset-4 hover:underline">
							{ppid.legalBasis} →
						</a>
					</div>
				</header>
				<ol class="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-8">
					{#each ppid.procedures as proc, idx (proc.step)}
						<li class="grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-4 py-5">
							<span class="ppid-num text-komdigi-blue tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
							<div class="space-y-1">
								<h3 class="ppid-item-title">{proc.step.replace(/^\d+\.\s*/, '')}</h3>
								<p class="text-sm leading-relaxed text-ink-body sm:text-[0.9375rem]">{proc.detail}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>
		</div>
	</section>

	<!-- 03. HAK PEMOHON -->
	<section aria-labelledby="hak-title" class="scroll-mt-24 border-b border-border-subtle bg-background py-12 sm:py-16">
		<div class="mx-auto max-w-[1280px] space-y-8 px-4 sm:px-6 lg:px-8">
			<div>
				<p class="ppid-kicker tabular-nums">02 / Pemohon</p>
				<h2 id="hak-title" class="ppid-title mt-1">Hak atas informasi</h2>
			</div>
			<ul class="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
				{#each ppid.rights as right, idx (right)}
					<li class="space-y-2 border-t border-border-subtle pt-5">
						<span class="ppid-num text-komdigi-blue tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
						<p class="text-sm leading-relaxed font-medium text-primary-navy sm:text-[0.9375rem]">{right}</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- 04. KONTAK PPID PUSAT VS BALMON PEKANBARU -->
	<section id="desk" aria-labelledby="desk-title" class="scroll-mt-24 bg-section-bg py-12 sm:py-16">
		<div class="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
			<div class="rounded-2xl border border-border-subtle bg-background p-5 sm:p-8 lg:col-span-7">
				<p class="ppid-kicker tabular-nums">03 / Kontak Resmi</p>
				<h2 id="desk-title" class="ppid-title mt-1">Layanan PPID Pusat</h2>
				<p class="mt-2 text-sm font-semibold text-primary-navy">{ppid.contact.officer}</p>

				<dl class="mt-6 divide-y divide-border-subtle border-y border-border-subtle">
					<div class="flex flex-wrap items-center justify-between gap-3 py-4">
						<div class="min-w-0">
							<dt class="flex items-center gap-1.5 text-xs font-semibold text-ink-muted uppercase"><Mail size={14} aria-hidden="true" />Email</dt>
							<dd><a href={`mailto:${ppid.contact.email}`} class="inline-flex min-h-11 items-center text-sm font-bold break-all text-primary-navy hover:text-komdigi-link">{ppid.contact.email}</a></dd>
						</div>
						<button type="button" onclick={() => copyText('email', ppid.contact.email)} aria-label={`Salin email ${ppid.contact.email}`} class={['inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors', copyCls('email')]}>
							{#if copyState?.key === 'email' && copyState.status === 'copied'}<Check size={14} aria-hidden="true" />Tersalin{:else if copyState?.key === 'email' && copyState.status === 'error'}Salin manual{:else}<Copy size={13} aria-hidden="true" />Salin{/if}
						</button>
					</div>
					<div class="flex flex-wrap items-center justify-between gap-3 py-4">
						<div>
							<dt class="flex items-center gap-1.5 text-xs font-semibold text-ink-muted uppercase"><Phone size={14} aria-hidden="true" />Kontak</dt>
							<dd><a href={phoneHref} class="inline-flex min-h-11 items-center text-sm font-bold text-primary-navy tabular-nums hover:text-komdigi-link">{ppid.contact.phone}</a></dd>
						</div>
						<button type="button" onclick={() => copyText('phone', ppid.contact.phone)} aria-label={`Salin nomor ${ppid.contact.phone}`} class={['inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors', copyCls('phone')]}>
							{#if copyState?.key === 'phone' && copyState.status === 'copied'}<Check size={14} aria-hidden="true" />Tersalin{:else if copyState?.key === 'phone' && copyState.status === 'error'}Salin manual{:else}<Copy size={13} aria-hidden="true" />Salin{/if}
						</button>
					</div>
					<div class="py-4">
						<dt class="flex items-center gap-1.5 text-xs font-semibold text-ink-muted uppercase"><MapPin size={14} aria-hidden="true" />Lokasi PPID Pusat</dt>
						<dd class="mt-1.5 text-sm leading-relaxed text-primary-navy">{ppid.contact.deskLocation}</dd>
					</div>
				</dl>

				{#if sourceSafe}
					<Button href={ppid.source.url} target="_blank" rel="noopener noreferrer" class="mt-6 min-h-12 w-full rounded-full bg-komdigi-navy-mid px-6 text-xs font-semibold text-white normal-case shadow-none hover:bg-primary-navy sm:w-fit">
						<span>Buka layanan resmi</span><ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
						<span class="sr-only"> (buka di tab baru)</span>
					</Button>
				{/if}
			</div>

			<aside class="space-y-4 lg:col-span-5">
				<figure class="space-y-3 rounded-2xl border border-border-subtle bg-background p-4">
					{@render mediaFrame('map', 'aspect-[4/3]')}
					<figcaption class="space-y-1.5 text-xs text-ink-body">
						<p class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-institutional-gold" aria-hidden="true"></span><span><strong class="text-primary-navy">Jakarta Pusat:</strong> PPID Kementerian (Daring)</span></p>
						<p class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-komdigi-blue" aria-hidden="true"></span><span><strong class="text-primary-navy">Pekanbaru, Riau:</strong> Balmon UPT Lokal</span></p>
					</figcaption>
				</figure>
				<div class="rounded-2xl border border-border-subtle bg-background p-5">
					<p class="text-xs font-bold tracking-[0.06em] text-gold-accessible uppercase">Butuh layanan teknis di Riau?</p>
					<p class="mt-1 text-sm text-ink-body">Kunjungi halaman kontak resmi untuk layanan dan pengaduan lokal di Pekanbaru.</p>
					<a href="/kontak" class="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-komdigi-link underline-offset-4 hover:underline">
						<span>Kontak {INSTITUTION_IDENTITY.shortName}</span>
						<ArrowRight size={15} strokeWidth={1.75} class="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
					</a>
				</div>
			</aside>
		</div>
		<span class="sr-only" aria-live="polite">
			{copyState?.status === 'copied' ? 'Berhasil disalin ke papan klip.' : copyState?.status === 'error' ? 'Gagal menyalin otomatis, silakan salin manual.' : ''}
		</span>
	</section>
</div>

<style>
	.internal-page.ppid-page { padding: 0; background: var(--color-background); }
	.internal-page.ppid-page .ppid-hero-title { margin-top: 0; font-size: clamp(1.85rem, 4.2vw, 3rem); font-weight: 700; line-height: 1.08; letter-spacing: -0.04em; color: var(--color-primary-navy); }
	.internal-page.ppid-page .ppid-title { font-size: clamp(1.375rem, 2.6vw, 1.9rem); font-weight: 700; line-height: 1.18; letter-spacing: -0.03em; color: var(--color-primary-navy); }
	.internal-page.ppid-page .ppid-kicker { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-gold-accessible); }
	.internal-page.ppid-page .ppid-item-title { font-size: 1rem; font-weight: 700; line-height: 1.35; color: var(--color-primary-navy); }
	.ppid-num { font-size: clamp(1.5rem, 2.6vw, 2rem); font-weight: 300; line-height: 1.05; }
	.internal-page.ppid-page :is(a, button):focus-visible { outline: 2px solid var(--color-komdigi-royal); outline-offset: 2px; }
</style>
