<script lang="ts">
	// 01. DEPENDENCIES & GENERATED CDN ASSETS (GEN-L07..L08)
	import '$lib/internal.css';
	import {
		ArrowDown,
		ArrowLeft,
		ArrowRight,
		Check,
		Clock3,
		Copy,
		ExternalLink,
		ImageOff,
		Mail,
		MapPin,
		MessageCircle,
		Phone
	} from '@lucide/svelte';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';
	import type { PageProps } from './$types';

	const COMPLAINT_MEDIA = {
		hero: {
			src: '/images/services/mobile-df-unit.webp',
			alt:
				'Ilustrasi komik 2D Si Juki berdiri di samping mobil ' +
				'pemantauan bergerak (Mobile Direction Finding) berantena ' +
				'pengarah di atap kendaraan',
			label: '24:10'
		},
		evidence: {
			src: '/images/services/rf-analyzer-evidence.webp',
			alt:
				'Ilustrasi komik 2D Si Juki mengamati puncak sinyal ' +
				'gangguan pada spectrum analyzer portabel di samping ' +
				'konektor koaksial dan kabel RF',
			label: '16:9'
		}
	} as const;

	type MediaKey = keyof typeof COMPLAINT_MEDIA;

	// 02. DATA, CHECKLIST & CLIPBOARD STATE
	let { data }: PageProps = $props();
	const complaint = $derived(data.complaint);
	const contact = $derived(data.contact);

	let checked = $state<Record<number, boolean>>({});
	let failedMedia = $state<Partial<Record<MediaKey, boolean>>>({});
	let copyState = $state<{ key: string; status: 'copied' | 'error' } | null>(
		null
	);
	let timer: ReturnType<typeof setTimeout> | undefined;
	$effect(() => () => clearTimeout(timer));

	const isSafeHttpUrl = (raw?: string | null) =>
		Boolean(raw && /^https?:\/\/\S+$/i.test(raw.trim()));
	const cleanTitle = (t: string) => t.replace(/^\d+\.\s*/, '').trim();

	const totalReq = $derived(complaint.requiredInformation.length);
	const readyCount = $derived(
		complaint.requiredInformation.filter((_, i) => Boolean(checked[i])).length
	);
	const progressPct = $derived(
		totalReq > 0 ? Math.round((readyCount / totalReq) * 100) : 0
	);
	const allReady = $derived(totalReq > 0 && readyCount === totalReq);
	const portalSafe = $derived(isSafeHttpUrl(complaint.channels.onlinePortal));
	const hoursNote = $derived(
		(contact.serviceHours as { note?: string }).note ?? ''
	);

	async function copyText(key: string, value: string) {
		clearTimeout(timer);
		try {
			if (!navigator.clipboard?.writeText) {
				throw new Error('Clipboard unavailable');
			}
			await navigator.clipboard.writeText(value);
			copyState = { key, status: 'copied' };
		} catch {
			copyState = { key, status: 'error' };
		}
		timer = setTimeout(() => (copyState = null), 1800);
	}

	const copyBtnClass = (key: string) =>
		copyState?.key === key && copyState.status === 'copied'
			? 'border-komdigi-blue bg-komdigi-blue text-white'
			: copyState?.key === key && copyState.status === 'error'
				? 'border-alert-red bg-[#FFF0EE] text-alert-red'
				: 'border-border-subtle bg-background text-primary-navy hover:border-komdigi-blue';
</script>

<svelte:head>
	<title>{complaint.title} | {INSTITUTION_IDENTITY.shortName}</title>
	<meta name="description" content={complaint.description} />
</svelte:head>

{#snippet mediaFrame(key: MediaKey, cls: string, eager = false)}
	{@const media = COMPLAINT_MEDIA[key]}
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
				class="size-full object-cover object-center"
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

<div class="internal-page complaint-page antialiased">
	<!-- [A] PRIORITY HERO -->
	<header
		class="border-t-[3px] border-t-alert-red border-b border-border-subtle bg-background pt-6 pb-10 sm:pt-8 sm:pb-12"
	>
		<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
			<nav aria-label="Jejak halaman" class="mb-5">
				<a
					href="/layanan"
					class="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-komdigi-link underline-offset-4 hover:underline"
				>
					<ArrowLeft
						size={16}
						strokeWidth={1.75}
						class="transition-transform duration-160 group-hover:-translate-x-0.5 motion-reduce:transition-none"
						aria-hidden="true"
					/>
					<span>Kembali ke Layanan</span>
				</a>
			</nav>

			<div
				class="mb-7 grid grid-cols-1 gap-6 lg:mb-8 lg:grid-cols-12 lg:items-end lg:gap-8"
			>
				<div class="min-w-0 lg:col-span-8">
					<span
						class="inline-flex rounded-full bg-[#FFF0EE] px-3 py-1 text-xs font-semibold tracking-[0.06em] text-alert-red uppercase"
					>
						{complaint.eyebrow}
					</span>
					<h1 class="cmp-hero-title mt-3">{complaint.title}</h1>
					<p
						class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base"
					>
						{complaint.description}
					</p>
				</div>

				<div class="lg:col-span-4 lg:flex lg:justify-end">
					<a
						href="#kanal"
						class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-alert-red px-6 text-xs font-semibold text-white transition-colors hover:bg-[#7D000D] active:scale-[0.985] sm:w-fit"
					>
						<span>{complaint.actionLabel}</span>
						<ArrowDown size={15} strokeWidth={1.75} aria-hidden="true" />
					</a>
				</div>
			</div>

			<figure>
				{@render mediaFrame(
					'hero',
					'aspect-[16/10] sm:aspect-[24/10]',
					true
				)}
			</figure>
		</div>
	</header>

	<!-- [B] 01 / INTERACTIVE READINESS CHECKLIST -->
	<section
		aria-labelledby="syarat-title"
		class="border-b border-border-subtle bg-section-bg py-12 sm:py-16"
	>
		<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
			<div class="mb-4 flex flex-wrap items-end justify-between gap-4">
				<div>
					<p class="cmp-kicker tabular-nums">01 / Persiapan</p>
					<h2 id="syarat-title" class="cmp-title mt-1">
						Daftar Periksa Kesiapan Laporan
					</h2>
				</div>

				<div class="flex items-center gap-2.5">
					<span
						aria-live="polite"
						class={[
							'rounded-full border px-3.5 py-1.5 text-xs font-semibold tabular-nums',
							allReady
								? 'border-komdigi-blue bg-surface-soft text-komdigi-blue'
								: 'border-border-subtle bg-background text-primary-navy'
						]}
					>
						{readyCount}/{totalReq} siap dilaporkan
					</span>
					{#if readyCount > 0}
						<button
							type="button"
							onclick={() => (checked = {})}
							class="min-h-11 cursor-pointer px-2 text-xs font-semibold text-komdigi-link underline-offset-4 hover:underline"
						>
							Reset
						</button>
					{/if}
				</div>
			</div>

			<div
				class="mb-7 h-1.5 w-full overflow-hidden rounded-full bg-border-subtle"
				aria-hidden="true"
			>
				<div
					class="h-full bg-komdigi-blue transition-[width] duration-200 motion-reduce:transition-none"
					style={`width: ${progressPct}%`}
				></div>
			</div>

			<div
				class="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-background"
			>
				{#each complaint.requiredInformation as info, idx (info)}
					<label
						class="flex min-h-14 cursor-pointer items-start gap-3.5 px-4 py-3.5 transition-colors hover:bg-section-bg sm:items-center sm:px-5"
					>
						<input
							type="checkbox"
							bind:checked={checked[idx]}
							class="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-komdigi-blue sm:mt-0"
						/>
						<span
							class="text-sm leading-relaxed text-primary-navy sm:text-[0.9375rem]"
						>
							{info}
						</span>
					</label>
				{/each}
			</div>
		</div>
	</section>

	<!-- [C] 02 / PANDUAN BUKTI (GEN-L08) + 5 LANGKAH -->
	<section
		aria-labelledby="lapor-title"
		class="border-b border-border-subtle bg-background py-12 sm:py-16"
	>
		<div
			class="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8"
		>
			<div class="min-w-0 lg:col-span-5">
				<p class="cmp-kicker tabular-nums">02 / Pelaporan</p>
				<h2 id="lapor-title" class="cmp-title mt-1 mb-5">
					Panduan Bukti &amp; Alur Penanganan
				</h2>
				<figure>
					{@render mediaFrame('evidence', 'aspect-video')}
					<figcaption class="mt-2.5 text-xs leading-relaxed text-ink-muted">
						Periksa konektor/feeder dan dokumentasikan puncak sinyal gangguan
						bila tersedia.
					</figcaption>
				</figure>
			</div>

			<ol
				class="min-w-0 divide-y divide-border-subtle border-y border-border-subtle lg:col-span-7"
			>
				{#each complaint.steps as step, idx (step.title)}
					<li
						class="grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-4 py-5"
					>
						<span class="cmp-step-num text-komdigi-blue tabular-nums">
							{String(idx + 1).padStart(2, '0')}
						</span>
						<div class="min-w-0 space-y-1">
							<h3 class="cmp-step-title">{cleanTitle(step.title)}</h3>
							<p class="text-sm leading-relaxed text-ink-body sm:text-[0.9375rem]">
								{step.detail}
							</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<!-- [D] 03 / KANAL RESMI TERPADU -->
	<section
		id="kanal"
		aria-labelledby="kanal-title"
		class="scroll-mt-24 bg-section-bg py-12 sm:py-16"
	>
		<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
			<div class="mb-7 flex flex-wrap items-end justify-between gap-4">
				<div>
					<p class="cmp-kicker tabular-nums">03 / Kanal Resmi</p>
					<h2 id="kanal-title" class="cmp-title mt-1">
						Saluran Pengaduan Terpadu
					</h2>
				</div>

				{#if portalSafe}
					<a
						href={complaint.channels.onlinePortal}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-alert-red px-6 text-xs font-semibold text-white transition-colors hover:bg-[#7D000D] active:scale-[0.985] sm:w-fit"
					>
						<span>Buka Trouble Ticket Gangguan SFR</span>
						<ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
						<span class="sr-only"> (buka di tab baru)</span>
					</a>
				{/if}
			</div>

			<div
				class="divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle bg-background"
			>
				<!-- Telepon -->
				<div
					class="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6"
				>
					<div class="flex min-w-0 items-center gap-3.5">
						<span
							class="grid size-10 shrink-0 place-items-center rounded-full bg-surface-soft text-komdigi-blue"
							aria-hidden="true"
						>
							<Phone size={17} strokeWidth={1.75} />
						</span>
						<div class="min-w-0">
							<p class="text-xs font-semibold text-ink-muted uppercase">
								Telepon Aduan
							</p>
							<a
								href={contact.phone.href}
								class="inline-flex min-h-11 items-center text-base font-bold text-primary-navy tabular-nums hover:text-komdigi-link"
							>
								{contact.phone.label}
							</a>
						</div>
					</div>
					<button
						type="button"
						onclick={() => copyText('phone', contact.phone.label)}
						aria-label={`Salin nomor telepon ${contact.phone.label}`}
						class={[
							'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors',
							copyBtnClass('phone')
						]}
					>
						{#if copyState?.key === 'phone' && copyState.status === 'copied'}
							<Check size={14} strokeWidth={2} aria-hidden="true" />
							<span>Tersalin</span>
						{:else if copyState?.key === 'phone' && copyState.status === 'error'}
							<span>Salin manual</span>
						{:else}
							<Copy size={13} strokeWidth={1.75} aria-hidden="true" />
							<span>Salin</span>
						{/if}
					</button>
				</div>

				<!-- WhatsApp -->
				<div
					class="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6"
				>
					<div class="flex min-w-0 items-center gap-3.5">
						<span
							class="grid size-10 shrink-0 place-items-center rounded-full bg-surface-soft text-komdigi-blue"
							aria-hidden="true"
						>
							<MessageCircle size={17} strokeWidth={1.75} />
						</span>
						<div class="min-w-0">
							<p class="text-xs font-semibold text-ink-muted uppercase">
								WhatsApp Pelayanan &amp; Aduan
							</p>
							<p class="text-base font-bold text-primary-navy tabular-nums">
								{contact.whatsapp.label}
							</p>
						</div>
					</div>
					<a
						href={contact.whatsapp.href}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-komdigi-navy-mid px-4 text-xs font-semibold text-white transition-colors hover:bg-primary-navy"
					>
						<span>WhatsApp</span>
						<ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
						<span class="sr-only"> (buka di tab baru)</span>
					</a>
				</div>

				<!-- Email -->
				<div
					class="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6"
				>
					<div class="flex min-w-0 items-center gap-3.5">
						<span
							class="grid size-10 shrink-0 place-items-center rounded-full bg-surface-soft text-komdigi-blue"
							aria-hidden="true"
						>
							<Mail size={17} strokeWidth={1.75} />
						</span>
						<div class="min-w-0">
							<p class="text-xs font-semibold text-ink-muted uppercase">
								Email Aduan
							</p>
							<a
								href={contact.email.href}
								class="inline-flex min-h-11 items-center text-sm font-bold break-all text-primary-navy hover:text-komdigi-link sm:text-base"
							>
								{contact.email.label}
							</a>
						</div>
					</div>
					<button
						type="button"
						onclick={() => copyText('email', contact.email.label)}
						aria-label={`Salin email ${contact.email.label}`}
						class={[
							'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors',
							copyBtnClass('email')
						]}
					>
						{#if copyState?.key === 'email' && copyState.status === 'copied'}
							<Check size={14} strokeWidth={2} aria-hidden="true" />
							<span>Tersalin</span>
						{:else if copyState?.key === 'email' && copyState.status === 'error'}
							<span>Salin manual</span>
						{:else}
							<Copy size={13} strokeWidth={1.75} aria-hidden="true" />
							<span>Salin</span>
						{/if}
					</button>
				</div>

				<!-- Loket Kantor -->
				<div
					class="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6"
				>
					<div class="flex min-w-0 items-start gap-3.5">
						<span
							class="grid size-10 shrink-0 place-items-center rounded-full bg-surface-soft text-komdigi-blue"
							aria-hidden="true"
						>
							<MapPin size={17} strokeWidth={1.75} />
						</span>
						<div class="min-w-0 space-y-0.5">
							<p class="text-xs font-semibold text-ink-muted uppercase">
								Loket Pelayanan Langsung
							</p>
							<p class="text-sm leading-relaxed font-semibold text-primary-navy">
								{complaint.channels.office}
							</p>
						</div>
					</div>
					<a
						href="/kontak"
						class="group inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-komdigi-link underline-offset-4 hover:underline"
					>
						<span>Lokasi &amp; petunjuk arah kantor</span>
						<ArrowRight
							size={14}
							strokeWidth={1.75}
							class="transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none"
							aria-hidden="true"
						/>
					</a>
				</div>

				<!-- Jam Layanan & Catatan Darurat -->
				<div class="flex items-start gap-3.5 bg-surface-ice/55 px-5 py-4 sm:px-6">
					<Clock3
						size={18}
						strokeWidth={1.75}
						class="mt-0.5 shrink-0 text-komdigi-blue"
						aria-hidden="true"
					/>
					<div class="space-y-1">
						<p class="text-sm font-bold text-primary-navy tabular-nums">
							{contact.serviceHours.days} · {contact.serviceHours.time}
						</p>
						{#if hoursNote}
							<p class="text-xs leading-relaxed text-ink-body sm:text-sm">
								{hoursNote}
							</p>
						{/if}
					</div>
				</div>
			</div>

			<span class="sr-only" aria-live="polite">
				{copyState?.status === 'copied'
					? 'Berhasil disalin ke papan klip.'
					: copyState?.status === 'error'
						? 'Gagal menyalin otomatis, silakan salin manual.'
						: ''}
			</span>
		</div>
	</section>
</div>

<style>
	.internal-page.complaint-page {
		padding: 0;
		background: var(--color-background);
	}
	.internal-page.complaint-page .cmp-hero-title {
		max-width: 20ch;
		margin-top: 0.75rem;
		font-size: clamp(1.9rem, 4.4vw, 3.25rem);
		font-weight: 700;
		line-height: 1.08;
		letter-spacing: -0.04em;
		color: var(--color-primary-navy);
	}
	.internal-page.complaint-page .cmp-title {
		font-size: clamp(1.4rem, 2.8vw, 2.125rem);
		font-weight: 700;
		line-height: 1.15;
		letter-spacing: -0.03em;
		color: var(--color-primary-navy);
	}
	.internal-page.complaint-page .cmp-kicker {
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-gold-accessible);
	}
	.internal-page.complaint-page .cmp-step-num {
		font-size: clamp(1.5rem, 2.6vw, 2.125rem);
		font-weight: 300;
		line-height: 1.05;
	}
	.internal-page.complaint-page .cmp-step-title {
		font-size: 1rem;
		font-weight: 700;
		line-height: 1.35;
		color: var(--color-primary-navy);
	}
	.internal-page.complaint-page :is(a, button, input):focus-visible {
		outline: 2px solid var(--color-komdigi-royal);
		outline-offset: 2px;
	}
</style>