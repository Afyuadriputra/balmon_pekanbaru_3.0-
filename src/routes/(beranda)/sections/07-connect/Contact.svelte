<script lang="ts">
	// 01. DEPENDENCIES, PROPS & CLIPBOARD STATE
	import {
		ArrowRight, ArrowUpRight, AtSign, BookOpen, Check, CircleHelp,
		Clock3, Copy, Mail, MapPinned, MessageCircle, Phone, TriangleAlert
	} from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { reveal } from '$lib/actions/reveal';
	import type { ConnectData } from '../../data/07-connect';

	type ContactWithOptional = ConnectData['contact'] & {
		address: ConnectData['contact']['address'] & { landmark?: string };
		hours: ConnectData['contact']['hours'] & { note?: string };
	};
	let { data }: { data: ContactWithOptional } = $props();
	let copyState = $state<{ key: string; status: 'copied' | 'error' } | null>(null);
	let timer: ReturnType<typeof setTimeout> | undefined;
	$effect(() => () => clearTimeout(timer));

	const icons = { 'book-open': BookOpen, 'circle-help': CircleHelp, 'message-circle': MessageCircle, 'triangle-alert': TriangleAlert } as const;
	const fmtCoord = (lat: number, lng: number) => `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'LU' : 'LS'}, ${Math.abs(lng).toFixed(4)}° ${lng >= 0 ? 'BT' : 'BB'}`;
	const coordLabel = $derived(fmtCoord(data.coordinates.latitude, data.coordinates.longitude));
	const channels = $derived([
		{ id: 'phone', icon: Phone, label: data.phone.label, href: data.phone.href, external: false, copyable: true, meta: 'Telepon' },
		{ id: 'whatsapp', icon: MessageCircle, label: data.whatsapp.label, href: data.whatsapp.target.href, external: true, copyable: false, meta: 'WhatsApp ↗' },
		{ id: 'email', icon: Mail, label: data.email.label, href: data.email.href, external: false, copyable: true, meta: 'Email' },
		{ id: 'instagram', icon: AtSign, label: data.instagram.label, href: data.instagram.target.href, external: true, copyable: false, meta: 'Instagram ↗' }
	]);

	async function copyText(key: string, value: string) {
		clearTimeout(timer);
		try {
			if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
			await navigator.clipboard.writeText(value);
			copyState = { key, status: 'copied' };
		} catch {
			copyState = { key, status: 'error' };
		}
		timer = setTimeout(() => (copyState = null), 1800);
	}
	const copyChipClass = (key: string) =>
		copyState?.key === key && copyState.status === 'copied'
			? 'border-komdigi-blue bg-surface-soft text-komdigi-blue'
			: copyState?.key === key && copyState.status === 'error'
				? 'border-alert-red bg-alert-red/[0.06] text-alert-red'
				: 'border-border-subtle bg-section-bg text-komdigi-link hover:border-komdigi-blue';
</script>

<div use:reveal class="min-w-0 space-y-8 sm:space-y-12">
	<!-- 02. ZONE 2: 4-ITEM HAIRLINE QUICK-ACTION STRIP -->
	<div class="grid min-w-0 grid-cols-2 border-y border-border-subtle lg:grid-cols-4">
		{#each data.actions as action, i (action.label)}
			{@const Icon = icons[action.icon]}
			{@const isDanger = action.tone === 'danger'}
			<a
				href={action.target.href}
				target={action.target.type === 'external' ? '_blank' : undefined}
				rel={action.target.type === 'external' ? 'noopener noreferrer' : undefined}
				class={[
					'group flex min-w-0 flex-col justify-between gap-3.5 p-3.5 transition-colors duration-220 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-komdigi-blue motion-reduce:transition-none sm:gap-4 sm:p-5',
					i === 0 && 'border-r border-b border-border-subtle lg:border-b-0',
					i === 1 && 'border-b border-border-subtle lg:border-r lg:border-b-0',
					i === 2 && 'border-r border-border-subtle',
					isDanger ? 'bg-alert-red/[0.06] hover:bg-alert-red/[0.11]' : 'hover:bg-background'
				]}
			>
				<div class="flex items-center justify-between gap-2">
					<Icon size={20} strokeWidth={1.75} class={isDanger ? 'shrink-0 text-alert-red' : 'shrink-0 text-komdigi-blue'} aria-hidden="true" />
					<ArrowRight size={16} strokeWidth={1.75} class={['shrink-0 transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none', isDanger ? 'text-alert-red' : 'text-komdigi-link']} aria-hidden="true" />
				</div>
				<div class="min-w-0 space-y-1">
					<h3 class={['text-sm leading-snug font-bold tracking-[-0.015em] sm:text-base', isDanger ? 'text-alert-red' : 'text-primary-navy group-hover:text-komdigi-link']}>{action.label}</h3>
					<p class={['text-xs leading-relaxed sm:text-sm', isDanger ? 'text-primary-navy' : 'text-ink-body']}>{action.description}</p>
				</div>
			</a>
		{/each}
	</div>

	<!-- 03. ZONE 3: UNIFIED 5/7 LOCATION & CONCIERGE HUB (peta Google Maps inline langsung tampil) -->
	<div class="grid min-w-0 grid-cols-1 overflow-hidden rounded-2xl border border-border-subtle bg-background lg:grid-cols-12">
		<!-- Left 5 Cols: Address, Channels & Hours -->
		<div class="order-last flex min-w-0 flex-col justify-between gap-5 p-4 sm:p-6 lg:order-first lg:col-span-5 lg:gap-6 lg:p-8">
			<div class="space-y-3">
				<p class="text-xs font-semibold tracking-[0.06em] text-komdigi-link uppercase">{data.address.eyebrow}</p>
				<p class="text-base leading-snug font-bold text-primary-navy">{data.address.text}</p>
				{#if data.address.landmark}<p class="text-xs leading-relaxed text-ink-body sm:text-sm">{data.address.landmark}</p>{/if}

				<div class="flex flex-wrap items-center gap-2 pt-1">
					<button type="button" onclick={() => copyText('coords', coordLabel)} aria-label={`Salin koordinat ${coordLabel}`} class={['active-press inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-semibold tabular-nums transition-colors duration-160 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue', copyChipClass('coords')]}>
						<span>{coordLabel}</span>
						{#if copyState?.key === 'coords' && copyState.status === 'copied'}<Check size={14} strokeWidth={2.1} aria-hidden="true" /><span>Tersalin</span>
						{:else if copyState?.key === 'coords' && copyState.status === 'error'}<span>Salin manual</span>
						{:else}<Copy size={13} strokeWidth={1.75} aria-hidden="true" /><span>Salin</span>{/if}
					</button>
					<Button href={data.googleMapsTarget.href} target="_blank" rel="noopener noreferrer" aria-label={data.address.ariaLabel} class="min-h-11 rounded-lg bg-komdigi-blue px-4 text-xs font-semibold text-white shadow-none transition-colors duration-160 hover:bg-komdigi-royal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue">
						<span>{data.address.directions}</span><ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" /><span class="sr-only"> (tab baru)</span>
					</Button>
				</div>
			</div>

			<div class="border-t border-border-subtle pt-4">
				<p class="pb-1 text-xs font-semibold tracking-[0.06em] text-komdigi-link uppercase">{data.contactHeading}</p>
				<div class="divide-y divide-border-light">
					{#each channels as ch (ch.id)}
						{@const ChIcon = ch.icon}
						<div class="flex min-h-12 items-center justify-between gap-2 py-1">
							<a href={ch.href} target={ch.external ? '_blank' : undefined} rel={ch.external ? 'noopener noreferrer' : undefined} class="inline-flex min-h-11 min-w-0 flex-1 items-center gap-2.5 text-sm font-semibold text-primary-navy transition-colors hover:text-komdigi-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue">
								<ChIcon size={16} strokeWidth={1.75} class="shrink-0 text-komdigi-blue" aria-hidden="true" />
								<span class={['min-w-0', ch.id === 'email' ? 'break-all' : 'tabular-nums']}>{ch.label}</span>
								{#if ch.external}<span class="sr-only"> (tab baru)</span>{/if}
							</a>
							{#if ch.copyable}
								<button type="button" onclick={() => copyText(ch.id, ch.label)} aria-label={`Salin ${ch.meta}: ${ch.label}`} class={['active-press inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1 rounded-lg border px-2.5 text-xs font-semibold transition-colors duration-160 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue', copyChipClass(ch.id)]}>
									{#if copyState?.key === ch.id && copyState.status === 'copied'}<Check size={13} strokeWidth={2.1} aria-hidden="true" /><span>Tersalin</span>
									{:else if copyState?.key === ch.id && copyState.status === 'error'}<span>Salin manual</span>
									{:else}<span>Salin</span>{/if}
								</button>
							{:else}
								<span class="shrink-0 text-xs font-medium text-ink-muted" aria-hidden="true">{ch.meta}</span>
							{/if}
						</div>
					{/each}
				</div>
			</div>

			<div class="flex items-start gap-3 border-t border-border-subtle pt-4">
				<Clock3 size={18} strokeWidth={1.75} class="mt-0.5 shrink-0 text-komdigi-blue" aria-hidden="true" />
				<div class="space-y-1">
					<p class="text-sm font-semibold text-primary-navy tabular-nums">{data.hours.days} · {data.hours.time}</p>
					{#if data.hours.note}<p class="text-xs leading-relaxed text-ink-muted">{data.hours.note}</p>{/if}
				</div>
			</div>
		</div>

		<!-- Right 7 Cols: Direct Inline Google Maps Iframe (fallback aman di z-0 belakang iframe) -->
		<div class="relative order-first aspect-[4/3] min-h-[260px] w-full overflow-hidden border-b border-border-subtle bg-surface-ice lg:order-last lg:col-span-7 lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-l">
			<div class="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-ink-muted">
				<MapPinned size={24} strokeWidth={1.6} class="text-komdigi-blue" aria-hidden="true" />
				<p class="text-sm font-semibold text-primary-navy">Memuat peta lokasi…</p>
				<p class="max-w-[34ch] text-xs leading-relaxed">{data.address.text}</p>
			</div>
			<iframe src={data.googleMapsEmbedUrl} title={data.mapTitle} loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" class="absolute inset-0 z-10 size-full border-0"></iframe>
			<span class="pointer-events-none absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-background/90 px-3.5 py-1.5 text-xs font-semibold text-primary-navy shadow-xs backdrop-blur-xs">
				<MapPinned size={14} strokeWidth={1.75} class="text-komdigi-blue" aria-hidden="true" />{data.mapBadge}
			</span>
			<!-- Kiri-bawah agar aman dari tombol mengambang WebsiteFeedbackCTA di kanan-bawah -->
			<a href={data.googleMapsTarget.href} target="_blank" rel="noopener noreferrer" class="active-press absolute bottom-3.5 left-3.5 z-20 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border-subtle bg-background px-4 text-xs font-semibold text-primary-navy shadow-xs transition-colors hover:border-komdigi-blue hover:text-komdigi-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue">
				<span>{data.openMapLabel}</span><ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" /><span class="sr-only"> (tab baru)</span>
			</a>
		</div>
	</div>

	<span class="sr-only" aria-live="polite">
		{copyState?.status === 'copied' ? 'Berhasil disalin ke papan klip.' : copyState?.status === 'error' ? 'Gagal menyalin otomatis, silakan salin manual.' : ''}
	</span>
</div>