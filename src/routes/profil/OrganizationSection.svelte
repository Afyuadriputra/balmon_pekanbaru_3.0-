<script lang="ts">
	// 01. TYPES, FOTO KEDUA & PEMETAAN TUGAS ASLI (functions.json)
	import { X } from '@lucide/svelte';
	import type {
		LeaderCardView,
		OperationalFunction
	} from '$lib/types/institution';

	interface Props {
		title: string;
		description: string;
		leaders: readonly LeaderCardView[];
		functions?: readonly OperationalFunction[];
		eyebrow?: string;
		sectionId?: string;
		emptyMessage?: string;
	}

	const ALT_PHOTOS: Partial<Record<string, { url: string; alt: string }>> = {
		'wan-fachrurazi': {
			url: '/images/leaders/wan-fachrurazi-2.png',
			alt: 'Potret kedua Wan Fachrurazi, S.T., M.M.'
		}
	};

	const TASK_MAP: Partial<Record<string, readonly string[]>> = {
		'wan-fachrurazi': ['01', '03', '09'],
		mulyadi: ['02', '03', '06'],
		nofriadi: ['07', '08'],
		'hatopan-panjaitan': ['04', '05']
	};

	let {
		title,
		description,
		leaders,
		functions = [],
		eyebrow = '05 / Tata Kelola',
		sectionId = 'struktur-organisasi',
		emptyMessage = 'Data struktur pimpinan sedang dalam pembaruan.'
	}: Props = $props();

	// 02. STATE & DERIVED ROSTER
	let loaded = $state<Record<string, boolean>>({});
	let failed = $state<Record<string, boolean>>({});
	let altHovered = $state<Record<string, boolean>>({});
	let altPinned = $state<Record<string, boolean>>({});
	let altSuppress = $state<Record<string, boolean>>({});
	let altTouched = $state<Record<string, boolean>>({});
	let activeDossier = $state<LeaderCardView | null>(null);
	let dialogEl = $state<HTMLDialogElement>();
	let lastTrigger: HTMLElement | null = null;

	const isVacant = (l: LeaderCardView) =>
		l.initials === '-' || /^[-–—\s]*$/.test(l.name);
	const lead = $derived(leaders.find((l) => l.isLead) ?? leaders[0] ?? null);
	const team = $derived(
		lead ? leaders.filter((l) => l.id !== lead.id) : []
	);
	const filledCount = $derived(leaders.filter((l) => !isVacant(l)).length);
	const vacantCount = $derived(leaders.length - filledCount);
	const pad2 = (n: number) => String(n).padStart(2, '0');

	const squadGrid = $derived.by(() => {
		const n = team.length;
		if (n === 1) return 'max-w-[260px] grid-cols-1';
		if (n === 2) return 'max-w-2xl grid-cols-2';
		if (n === 4) return 'grid-cols-2 lg:grid-cols-4';
		return 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';
	});

	const dossierTasks = $derived.by(() => {
		if (!activeDossier) return [];
		const codes = TASK_MAP[activeDossier.id] ?? [];
		return functions.filter((f) => codes.includes(f.code));
	});

	// 03. PHOTO SWAP, FALLBACK & MODAL HANDLERS
	function getAlt(l: LeaderCardView) {
		const entry = ALT_PHOTOS[l.id];
		if (!entry || isVacant(l) || !l.photoUrl) return null;
		const key = `${l.id}::alt::${entry.url}`;
		return failed[key] ? null : { ...entry, key };
	}

	function isAltOn(l: LeaderCardView) {
		const alt = getAlt(l);
		if (!alt || !loaded[alt.key]) return false;
		return Boolean(
			altPinned[l.id] || (altHovered[l.id] && !altSuppress[l.id])
		);
	}

	function onAltHover(id: string, on: boolean, type: string) {
		if (type !== 'mouse') return;
		if (on) {
			altTouched[id] = true;
			altHovered[id] = true;
			altSuppress[id] = false;
		} else {
			altHovered[id] = false;
			altSuppress[id] = false;
		}
	}

	function toggleAlt(id: string) {
		altTouched[id] = true;
		if (altPinned[id]) {
			altPinned[id] = false;
			if (altHovered[id]) altSuppress[id] = true;
		} else {
			altPinned[id] = true;
			altSuppress[id] = false;
		}
	}

	function trackImg(node: HTMLImageElement, key: string) {
		let off = false;
		const ok = () => !off && (loaded[key] = true);
		const err = () => !off && (failed[key] = true);
		if (node.complete) {
			queueMicrotask(() => (off ? null : node.naturalWidth > 0 ? ok() : err()));
		} else {
			node.addEventListener('load', ok, { once: true });
			node.addEventListener('error', err, { once: true });
		}
		return {
			destroy() {
				off = true;
				node.removeEventListener('load', ok);
				node.removeEventListener('error', err);
			}
		};
	}

	function hoverPreview(node: HTMLElement, id: string) {
	let current = id;
	const enter = (e: PointerEvent) =>
		current && onAltHover(current, true, e.pointerType);
	const leave = (e: PointerEvent) =>
		current && onAltHover(current, false, e.pointerType);

	node.addEventListener('pointerenter', enter);
	node.addEventListener('pointerleave', leave);
	return {
		update: (next: string) => (current = next),
		destroy() {
			node.removeEventListener('pointerenter', enter);
			node.removeEventListener('pointerleave', leave);
		}
	};
}

	function openDossier(l: LeaderCardView, trigger: HTMLElement) {
		if (isVacant(l)) return;
		activeDossier = l;
		lastTrigger = trigger;
		dialogEl?.showModal();
	}

	function onBackdrop(e: MouseEvent) {
		if (!dialogEl) return;
		const r = dialogEl.getBoundingClientRect();
		const out =
			e.clientX < r.left ||
			e.clientX > r.right ||
			e.clientY < r.top ||
			e.clientY > r.bottom;
		if (out) dialogEl.close();
	}
</script>

{#snippet studioPortrait(l: LeaderCardView, isHero: boolean)}
	{@const vacant = isVacant(l)}
	{@const baseKey = !vacant && l.photoUrl ? `${l.id}::${l.photoUrl}` : ''}
	{@const showBase = Boolean(baseKey && !failed[baseKey])}
	{@const alt = getAlt(l)}
	{@const altOn = isAltOn(l)}

	<div class="placeholder-core" aria-hidden="true">
		<span class="watermark tabular-nums" class:is-hero={isHero}>
			{l.indexLabel}
		</span>
		<span class={['monogram', vacant && 'is-vacant', isHero && 'is-hero']}>
			{vacant ? '—' : l.initials}
		</span>
	</div>

	{#if showBase && l.photoUrl}
		{#key baseKey}
			<img
				src={l.photoUrl}
				alt={l.photoAlt}
				width="400"
				height="500"
				loading="lazy"
				decoding="async"
				use:trackImg={baseKey}
				data-loaded={Boolean(loaded[baseKey])}
				class="portrait-img is-base"
			/>
		{/key}
	{/if}

	{#if alt}
		{#key alt.key}
			<img
				src={alt.url}
				alt=""
				width="400"
				height="500"
				decoding="async"
				aria-hidden="true"
				use:trackImg={alt.key}
				data-active={altOn}
				class="portrait-img is-alt"
			/>
		{/key}
		<span class="scanline" aria-hidden="true"></span>
	{/if}

	{#if !vacant}
		<span class="corner tl" aria-hidden="true"></span>
		<span class="corner tr" aria-hidden="true"></span>
		<span class="corner bl" aria-hidden="true"></span>
		<span class="corner br" aria-hidden="true"></span>
	{/if}
{/snippet}

<!-- 04. DARK HEROIC LEADERSHIP STAGE -->
<section
	id={sectionId}
	aria-labelledby="struktur-title"
	class="roster-stage text-white"
>
	<div
		class="mx-auto max-w-[1280px] space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:space-y-14 lg:px-8 lg:py-24"
	>
		<header
			class="flex flex-wrap items-end justify-between gap-5 border-b border-white/15 pb-7"
		>
			<div class="max-w-2xl space-y-3">
				<p class="roster-kicker tabular-nums">{eyebrow}</p>
				<h2 id="struktur-title" class="roster-title">{title}</h2>
				<p class="roster-muted text-sm leading-relaxed sm:text-[0.9375rem]">
					{description}
				</p>
			</div>
			{#if leaders.length > 0}
				<p
					class="rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-[#F1C972] tabular-nums"
				>
					{pad2(leaders.length)} Kursi · {pad2(filledCount)} Terisi ·
					{pad2(vacantCount)} Belum Terisi
				</p>
			{/if}
		</header>

		{#if lead}
			{@const leadVacant = isVacant(lead)}
			{@const leadAlt = getAlt(lead)}
			{@const leadAltOn = isAltOn(lead)}
			{@const phase = altTouched[lead.id] ? (leadAltOn ? 'in' : 'out') : 'idle'}

			<!-- TIER 1: COMMANDER PEDESTAL (01) -->
			<article
				class="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12"
			>
				<div class="lg:col-span-5">
<div
	class={[
		'roster-frame is-lead mx-auto max-w-[340px] lg:max-w-none',
		leadVacant && 'is-vacant'
	]}
	data-alt-active={leadAltOn}
	data-phase={phase}
	use:hoverPreview={leadAlt ? lead.id : ''}
>
						{@render studioPortrait(lead, true)}

						{#if leadAlt}
							<button
								type="button"
								aria-pressed={Boolean(altPinned[lead.id])}
								aria-label={altPinned[lead.id]
									? `Kembali ke foto utama ${lead.name}`
									: `Tampilkan foto kedua ${lead.name}`}
								onclick={() => toggleAlt(lead.id)}
								class="swap-pill tabular-nums"
							>
								<span>{leadAltOn ? '02/02' : '01/02'}</span>
								<span aria-hidden="true">⇄</span>
							</button>
							<span class="sr-only" aria-live="polite">
								{leadAltOn ? 'Menampilkan foto kedua.' : 'Menampilkan foto utama.'}
							</span>
						{/if}
					</div>
				</div>

				<div class="min-w-0 space-y-5 lg:col-span-7">
					<span
						class="inline-flex rounded-full border border-[#F1C972]/35 bg-[#F1C972]/15 px-3.5 py-1.5 text-xs font-semibold tracking-[0.06em] text-[#F1C972] uppercase tabular-nums"
					>
						{lead.indexLabel} · Pimpinan Utama
					</span>
					<h3 class={['lead-name', leadVacant && 'is-vacant']}>
						{leadVacant ? 'Posisi Belum Terisi' : lead.name}
					</h3>
					<p class="roster-muted max-w-prose text-sm leading-relaxed sm:text-base">
						{lead.role}
					</p>
					{#if !leadVacant && lead.grade.trim()}
						<p class="text-xs font-semibold text-[#F1C972] tabular-nums">
							{lead.grade}
						</p>
					{/if}
					<div class="h-0.5 w-20 rounded-full bg-institutional-gold" aria-hidden="true"></div>

					<div class="flex flex-wrap gap-2">
						<span class="scope-tag">Balmon Pekanbaru</span>
						<span class="scope-tag">Ditjen Infrastruktur Digital</span>
						<span class="scope-tag">Provinsi Riau</span>
					</div>

					<div class="flex flex-wrap items-center gap-3 pt-1">
						<a
							href="#tugas-fungsi"
							class="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-xs font-semibold text-white transition-colors hover:border-[#F1C972] hover:text-[#F1C972] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1C972]"
						>
							Lihat Mandat {functions.length || 9} Tugas &amp; Fungsi ↓
						</a>
						{#if !leadVacant}
							<button
								type="button"
								onclick={(e) => openDossier(lead, e.currentTarget)}
								class="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-white px-5 text-xs font-semibold text-primary-navy transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1C972]"
							>
								Buka Kartu Profil
							</button>
						{/if}
					</div>
				</div>
			</article>

			<!-- TIER 2: SQUAD ROSTER (02–05) -->
			{#if team.length > 0}
				<div class="space-y-5 border-t border-white/15 pt-8">
					<p class="roster-muted text-xs font-semibold tracking-[0.08em] uppercase">
						Jajaran Struktural &amp; Ketua Tim Kerja
					</p>
					<div class={['squad-grid grid gap-3.5 sm:gap-5', squadGrid]}>
						{#each team as l (l.id)}
							{@const vacant = isVacant(l)}
							{#if vacant}
								<div class="roster-frame is-vacant flex flex-col justify-between p-3.5 sm:p-4">
									<div class="flex items-center justify-between gap-2">
										<span class="roster-muted text-xs font-semibold tabular-nums">
											{l.indexLabel}
										</span>
										<span
											class="rounded-full border border-white/20 px-2 py-0.5 text-xs text-[#CBD8E3]"
										>
											Belum Terisi
										</span>
									</div>
									<span
										class="roster-muted m-auto text-2xl font-light"
										aria-hidden="true"
									>
										—
									</span>
									<div class="space-y-1">
										<p class="text-xs font-semibold text-[#F1C972]/85 uppercase">
											{l.role}
										</p>
										<h3 class="squad-name is-vacant">Posisi Belum Terisi</h3>
									</div>
								</div>
							{:else}
								<button
									type="button"
									onclick={(e) => openDossier(l, e.currentTarget)}
									aria-label={`Buka profil ${l.name}, ${l.role}`}
									class="squad-card roster-frame cursor-pointer text-left"
								>
									{@render studioPortrait(l, false)}
									<span class="squad-scrim" aria-hidden="true"></span>
									<span class="squad-index tabular-nums">{l.indexLabel}</span>
									<div class="squad-meta">
										<p class="squad-role">{l.role}</p>
										<h3 class="squad-name">{l.name}</h3>
										<span class="gold-line" aria-hidden="true"></span>
									</div>
								</button>
							{/if}
						{/each}
					</div>
				</div>
			{/if}
		{:else}
			<p class="roster-muted border-t border-white/15 pt-6 text-sm">
				{emptyMessage}
			</p>
		{/if}
	</div>
</section>

<!-- 05. EXECUTIVE DOSSIER MODAL -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialogEl}
	aria-labelledby="dossier-name"
	onclick={onBackdrop}
	onclose={() => lastTrigger?.focus()}
	class="dossier-dialog m-auto w-[min(92vw,680px)] overflow-hidden rounded-2xl border border-[#F1C972]/40 bg-[#071F33] p-0 text-white shadow-2xl"
>
	{#if activeDossier}
		<div class="grid grid-cols-1 sm:grid-cols-12">
			<div
				class="relative aspect-[4/3] bg-[#061826] sm:col-span-5 sm:aspect-auto sm:min-h-[340px]"
			>
				{#if activeDossier.photoUrl && !failed[`${activeDossier.id}::${activeDossier.photoUrl}`]}
					<img
						src={activeDossier.photoUrl}
						alt={activeDossier.photoAlt}
						width="400"
						height="500"
						class="size-full object-cover object-top"
					/>
				{:else}
					<div class="grid size-full place-items-center text-3xl font-bold text-[#F1C972]">
						{activeDossier.initials}
					</div>
				{/if}
				<span
					class="absolute top-3 left-3 rounded-full bg-[#071F33]/85 px-2.5 py-1 text-xs font-semibold text-[#F1C972] tabular-nums"
				>
					{activeDossier.indexLabel}
				</span>
			</div>

			<div class="flex flex-col justify-between gap-5 p-5 sm:col-span-7 sm:p-6">
				<div class="space-y-4">
					<div
						class="flex items-start justify-between gap-3 border-b border-white/15 pb-4"
					>
						<div class="min-w-0 space-y-1">
							<p class="text-xs font-semibold tracking-[0.06em] text-[#F1C972] uppercase">
								{activeDossier.isLead ? 'Pimpinan Utama' : 'Tim Kerja Strategis'}
							</p>
							<h3 id="dossier-name" class="text-lg font-bold text-white sm:text-xl">
								{activeDossier.name}
							</h3>
							<p class="text-xs leading-relaxed text-[#CBD8E3]">
								{activeDossier.role}
							</p>
						</div>
						<button
							type="button"
							onclick={() => dialogEl?.close()}
							aria-label="Tutup kartu profil"
							class="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1C972]"
						>
							<X size={18} strokeWidth={1.75} aria-hidden="true" />
						</button>
					</div>

					{#if dossierTasks.length > 0}
						<div class="space-y-2">
							<p class="text-xs font-semibold tracking-[0.06em] text-[#F1C972] uppercase">
								Tugas Terkait
							</p>
							<ul class="space-y-2">
								{#each dossierTasks as t (t.code)}
									<li
										class="flex gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3 text-xs leading-relaxed"
									>
										<span class="font-bold text-[#F1C972] tabular-nums">
											{t.code}
										</span>
										<span class="text-white">{t.title}</span>
									</li>
								{/each}
							</ul>
						</div>
					{/if}
				</div>

				<div class="flex justify-end border-t border-white/15 pt-4">
					<button
						type="button"
						onclick={() => dialogEl?.close()}
						class="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-white px-5 text-xs font-semibold text-primary-navy transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1C972]"
					>
						Tutup
					</button>
				</div>
			</div>
		</div>
	{/if}
</dialog>

<style>
	/* Override unlayered internal.css untuk panggung gelap */
	section.roster-stage {
		background: linear-gradient(180deg, #061826 0%, #0e2c45 100%);
	}
	section.roster-stage :is(h2, h3) {
		color: #fff;
	}
	section.roster-stage .is-vacant {
		color: #cbd8e3;
	}
	p.roster-kicker {
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #f1c972;
	}
	h2.roster-title {
		font-size: clamp(1.5rem, 3.2vw, 2.25rem);
		font-weight: 700;
		line-height: 1.15;
		letter-spacing: -0.03em;
	}
	p.roster-muted {
		color: #cbd8e3;
	}
	h3.lead-name {
		font-size: clamp(1.75rem, 3.6vw, 3rem);
		font-weight: 700;
		line-height: 1.1;
		letter-spacing: -0.03em;
	}
	.scope-tag {
		border-radius: 9999px;
		border: 1px solid rgba(255, 255, 255, 0.2);
		padding: 0.375rem 0.75rem;
		font-size: 0.75rem;
		font-weight: 600;
		color: #cbd8e3;
	}

	/* Frame Potret 4:5 & Rim Spotlight */
	.roster-frame {
		position: relative;
		aspect-ratio: 4 / 5;
		width: 100%;
		overflow: hidden;
		border-radius: 1rem;
		border: 1px solid rgba(255, 255, 255, 0.16);
		background:
			radial-gradient(circle at 50% 34%, rgba(30, 91, 133, 0.48), transparent 72%),
			#071f33;
	}
	.roster-frame.is-lead {
		border-color: rgba(241, 201, 114, 0.38);
	}
	.roster-frame.is-vacant {
		border-style: dashed;
		border-color: rgba(255, 255, 255, 0.26);
		background: rgba(7, 31, 51, 0.6);
	}
	.placeholder-core {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		pointer-events: none;
	}
	.watermark {
		position: absolute;
		top: 0.25rem;
		right: 0.75rem;
		font-size: clamp(3.5rem, 6vw, 5.5rem);
		font-weight: 700;
		line-height: 1;
		color: rgba(255, 255, 255, 0.06);
	}
	.watermark.is-hero {
		font-size: clamp(5rem, 9vw, 9rem);
	}
	.monogram {
		display: grid;
		size: 4.5rem;
		width: 4.5rem;
		height: 4.5rem;
		place-items: center;
		border-radius: 9999px;
		border: 1px solid rgba(241, 201, 114, 0.45);
		background: rgba(16, 47, 70, 0.85);
		font-size: 1.5rem;
		font-weight: 700;
		color: #f1c972;
	}
	.monogram.is-hero {
		width: 6.5rem;
		height: 6.5rem;
		font-size: 2rem;
	}

	/* Foto & RF Gold Shutter Wipe */
	.portrait-img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center top;
	}
	.portrait-img.is-base {
		z-index: 1;
		opacity: 0;
		transition:
			opacity 360ms var(--ease-enter),
			transform 520ms var(--ease-enter);
	}
	.portrait-img.is-base[data-loaded='true'] {
		opacity: 1;
	}
	.portrait-img.is-alt {
		z-index: 2;
		opacity: 0;
		clip-path: inset(100% 0 0 0);
		pointer-events: none;
		transition:
			clip-path 560ms cubic-bezier(0.22, 1, 0.36, 1),
			opacity 240ms var(--ease-standard);
	}
	.portrait-img.is-alt[data-active='true'] {
		opacity: 1;
		clip-path: inset(0 0 0 0);
	}
	.scanline {
		position: absolute;
		inset: 0;
		z-index: 3;
		opacity: 0;
		pointer-events: none;
		transform: translateY(100%);
	}
	.scanline::before {
		content: '';
		position: absolute;
		inset-inline: 0;
		top: -1px;
		height: 2px;
		background: linear-gradient(90deg, transparent, #f1c972, transparent);
	}
	.roster-frame[data-phase='in'] .scanline {
		animation: rf-in 560ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
	}
	.roster-frame[data-phase='out'] .scanline {
		animation: rf-out 480ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
	}
	@keyframes rf-in {
		0% {
			transform: translateY(100%);
			opacity: 0;
		}
		15% {
			opacity: 0.95;
		}
		100% {
			transform: translateY(0%);
			opacity: 0;
		}
	}
	@keyframes rf-out {
		0% {
			transform: translateY(0%);
			opacity: 0.9;
		}
		100% {
			transform: translateY(100%);
			opacity: 0;
		}
	}

	/* Viewfinder Corners & Swap Pill */
	.corner {
		position: absolute;
		z-index: 4;
		width: 12px;
		height: 12px;
		border: 0 solid #f1c972;
		opacity: 0;
		pointer-events: none;
		transition:
			opacity 220ms var(--ease-standard),
			transform 220ms var(--ease-enter);
	}
	.corner.tl {
		top: 10px;
		left: 10px;
		border-top-width: 2px;
		border-left-width: 2px;
	}
	.corner.tr {
		top: 10px;
		right: 10px;
		border-top-width: 2px;
		border-right-width: 2px;
	}
	.corner.bl {
		bottom: 10px;
		left: 10px;
		border-bottom-width: 2px;
		border-left-width: 2px;
	}
	.corner.br {
		bottom: 10px;
		right: 10px;
		border-bottom-width: 2px;
		border-right-width: 2px;
	}
	.roster-frame[data-alt-active='true'] .corner,
	.roster-frame:hover .corner,
	.roster-frame:focus-within .corner {
		opacity: 1;
	}
	.swap-pill {
		position: absolute;
		bottom: 0.875rem;
		left: 0.875rem;
		z-index: 5;
		display: inline-flex;
		min-height: 2.75rem;
		cursor: pointer;
		align-items: center;
		gap: 0.45rem;
		border-radius: 9999px;
		border: 1px solid rgba(255, 255, 255, 0.25);
		background: rgba(6, 24, 38, 0.8);
		padding: 0 0.875rem;
		font-size: 0.75rem;
		font-weight: 600;
		color: #fff;
		backdrop-filter: blur(8px);
	}
	.swap-pill:hover {
		border-color: #f1c972;
	}
	.swap-pill:focus-visible,
	.squad-card:focus-visible {
		outline: 2px solid #f1c972;
		outline-offset: 2px;
	}

	/* Squad Overlay, Spotlight Dim & Modal Backdrop */
	.squad-scrim {
		position: absolute;
		inset: 0;
		z-index: 3;
		background: linear-gradient(
			to top,
			rgba(5, 20, 34, 0.96) 0%,
			rgba(5, 20, 34, 0.56) 44%,
			transparent 76%
		);
		pointer-events: none;
	}
	.squad-index {
		position: absolute;
		top: 0.75rem;
		left: 0.75rem;
		z-index: 5;
		font-size: 0.75rem;
		font-weight: 700;
		color: #f1c972;
	}
	.squad-meta {
		position: absolute;
		inset-inline: 0;
		bottom: 0;
		z-index: 5;
		padding: 0.875rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	p.squad-role {
		font-size: 0.625rem;
		font-weight: 700;
		line-height: 1.35;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: #f1c972;
	}
	h3.squad-name {
		font-size: 0.875rem;
		font-weight: 700;
		line-height: 1.28;
		color: #fff;
	}
	@media (min-width: 640px) {
		p.squad-role {
			font-size: 0.6875rem;
		}
		h3.squad-name {
			font-size: 1rem;
		}
	}
	.gold-line {
		margin-top: 0.35rem;
		height: 2px;
		width: 100%;
		border-radius: 9999px;
		background: #f1c972;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 240ms var(--ease-enter);
	}
	.squad-card {
		transition:
			transform 240ms var(--ease-enter),
			opacity 240ms var(--ease-standard),
			border-color 240ms var(--ease-standard);
	}
	@media (hover: hover) {
		.squad-grid:hover .squad-card:not(:hover):not(:focus-within) {
			opacity: 0.74;
		}
		.squad-card:hover,
		.squad-card:focus-within {
			transform: translateY(-4px);
			border-color: rgba(241, 201, 114, 0.65);
		}
		.squad-card:hover .gold-line,
		.squad-card:focus-within .gold-line {
			transform: scaleX(1);
		}
	}
	dialog.dossier-dialog::backdrop {
		background: rgba(5, 13, 20, 0.72);
		backdrop-filter: blur(4px);
	}
	@media (prefers-reduced-motion: reduce) {
		.portrait-img.is-base,
		.portrait-img.is-alt,
		.squad-card,
		.gold-line,
		.corner {
			transition: none !important;
			clip-path: none !important;
			transform: none !important;
		}
		.scanline {
			display: none !important;
		}
	}
</style>