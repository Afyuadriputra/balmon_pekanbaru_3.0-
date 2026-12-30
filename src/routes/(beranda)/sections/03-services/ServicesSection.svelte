<script lang="ts">
	import { ArrowRight, ShieldCheck, Star, Zap } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { reveal } from '$lib/actions/reveal';
	import type { ServicesData } from '../../data/03-services';
	import Measurement from './Measurement.svelte';
	import ServiceCard from './ServiceCard.svelte';
	import Complaint from './Complaint.svelte';

	let { data }: { data: ServicesData } = $props();

	function parseKpiValue(raw: string): { figure: string; badge: string } {
		const parenMatch = raw.match(/^(.*?)\s*\(([^)]+)\)$/);
		if (parenMatch) {
			return { figure: parenMatch[1].trim(), badge: parenMatch[2].trim() };
		}
		const slaMatch = raw.match(/^(Maks\.\s*1\s*[x×]\s*24\s*Jam)\s+(.+)$/i);
		if (slaMatch) {
			return {
				figure: slaMatch[1].replace(/x/i, '×').trim(),
				badge: slaMatch[2].trim()
			};
		}
		return { figure: raw, badge: '' };
	}

	const metrics = $derived([
		{
			icon: Star,
			label: 'Kepuasan Masyarakat',
			tone: 'blue' as const,
			...parseKpiValue(data.services.statsHighlight.ikmScore)
		},
		{
			icon: ShieldCheck,
			label: 'Integritas Pelayanan',
			tone: 'blue' as const,
			...parseKpiValue(data.services.statsHighlight.integrityScore)
		},
		{
			icon: Zap,
			label: 'Respons Gangguan',
			tone: 'gold' as const,
			...parseKpiValue(data.services.statsHighlight.slaResponse)
		}
	]);

	const isExternalSource = $derived(/^https?:\/\//.test(data.dataSource.url));
</script>

<section
	id="services"
	aria-labelledby="services-title"
	class="overflow-x-clip bg-background px-4 py-10 text-primary-navy sm:px-6 sm:py-16 lg:px-8 lg:py-20"
>
	<div class="mx-auto max-w-[1280px]">
		<!-- Zone 1: Monumental Statement Header -->
		<header
			use:reveal
			class="grid grid-cols-1 gap-5 border-b border-border-subtle pb-8 sm:gap-6 sm:pb-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-12"
		>
			<div class="flex min-w-0 flex-col gap-3.5 sm:gap-4 lg:col-span-8">
				<p
					class="inline-flex items-center gap-2.5 text-xs leading-tight font-semibold tracking-[0.04em] text-primary-navy uppercase sm:text-[0.8125rem]"
				>
					<span class="inline-block h-3 w-1 shrink-0 bg-komdigi-blue" aria-hidden="true"></span>
					Layanan Balmon Pekanbaru
				</p>

				<h2
					id="services-title"
					class="max-w-[18ch] text-[clamp(2rem,8vw,4.75rem)] leading-[1.06] font-bold tracking-[-0.04em] text-balance text-primary-navy sm:leading-[1.01] lg:text-[clamp(3.25rem,5.5vw,4.75rem)] lg:leading-[0.98] lg:tracking-[-0.045em]"
				>
					<span class="block">{data.services.heading.first} {data.services.heading.second}</span>
					<span class="block">
						{data.services.heading.prefix}
						<span class="text-komdigi-blue">{data.services.heading.accent}</span>
					</span>
				</h2>
			</div>

			<div class="flex min-w-0 flex-col items-start gap-5 sm:gap-6 lg:col-span-4">
				<p class="max-w-[58ch] text-sm leading-[1.68] text-pretty text-ink-body sm:text-[0.9375rem]">
					{data.services.description}
				</p>

				<Button
					href={data.services.action.target.href}
					class="group/btn min-h-12 w-full justify-between rounded-lg bg-komdigi-blue px-5 text-[0.8125rem] font-semibold text-white shadow-none transition-colors duration-160 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-komdigi-royal active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-komdigi-blue motion-reduce:transition-none sm:w-fit sm:justify-center sm:px-6"
				>
					<span class="truncate">{data.services.action.label}</span>
					<ArrowRight
						size={16}
						strokeWidth={1.75}
						class="shrink-0 transition-transform duration-160 ease-[cubic-bezier(0.2,0,0,1)] group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
						aria-hidden="true"
					/>
				</Button>
			</div>
		</header>

		<!-- Open Spec-Sheet KPI Ribbon (Mobile 2+1 compact, Tablet/Desktop 3-col) -->
		<div
			class="grid grid-cols-2 border-b border-border-subtle md:grid-cols-3 md:divide-x md:divide-border-subtle"
		>
			{#each metrics as metric, idx (metric.label)}
				{@const Icon = metric.icon}
				<div
					class={`grid min-w-0 content-start gap-x-2 gap-y-1.5 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-y-2 md:py-8 ${
						idx === 0
							? 'border-r border-border-subtle pr-3 sm:pr-5 md:border-r-0 md:pr-6'
							: idx === 1
								? 'pl-3 sm:pl-5 md:px-6'
								: 'col-span-2 grid-cols-[minmax(0,1fr)_auto] items-center border-t border-border-subtle pt-4 pb-5 md:col-span-1 md:border-t-0 md:py-8 md:pl-6'
					}`}
				>
					<span
						class="col-start-1 row-start-1 inline-flex min-w-0 items-center gap-1.5 text-xs leading-snug font-semibold text-ink-muted"
					>
						<Icon
							size={15}
							strokeWidth={1.75}
							class="shrink-0 text-komdigi-blue sm:size-4"
							aria-hidden="true"
						/>
						<span class="min-w-0">{metric.label}</span>
					</span>

					<p
						class={`col-span-full row-start-2 leading-[1.12] font-bold tracking-[-0.03em] text-primary-navy tabular-nums ${
							idx === 2
								? 'text-[clamp(1.5rem,6vw,1.875rem)] md:text-[clamp(1.625rem,2.4vw,2.5rem)]'
								: 'text-[clamp(1.2rem,5vw,1.625rem)] md:text-[clamp(1.625rem,2.4vw,2.5rem)]'
						}`}
					>
						{metric.figure}
					</p>

					{#if metric.badge}
						<span
							class={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs leading-tight font-semibold ${
								metric.tone === 'gold'
									? 'bg-surface-gold-soft text-gold-accessible'
									: 'bg-surface-soft text-komdigi-link'
							} ${
								idx === 2
									? 'col-start-2 row-start-1 justify-self-end text-right'
									: 'col-start-1 row-start-3 mt-0.5 justify-self-start md:col-start-2 md:row-start-1 md:mt-0 md:justify-self-end'
							}`}
						>
							{metric.badge}
						</span>
					{/if}
				</div>
			{/each}
		</div>

		<!-- Zone 2: Flagship Editorial Split (Measurement) -->
		<div class="mt-10 sm:mt-12 lg:mt-16">
			<Measurement data={data.services.measurement} />
		</div>

		<!-- Zone 3: Swiss Service Directory Ledger -->
		<div class="mt-12 sm:mt-14 lg:mt-20" aria-labelledby="services-directory-title">
			<div
				class="flex flex-col gap-1 border-b border-border-subtle pb-4 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-2"
			>
				<h3
					id="services-directory-title"
					class="text-xs font-semibold tracking-[0.04em] text-primary-navy uppercase sm:text-[0.8125rem]"
				>
					Akses Cepat Layanan Utama
				</h3>
				<p class="text-xs font-medium text-ink-muted">
					{data.services.items.length} kanal resmi · ↗ membuka portal eksternal
				</p>
			</div>

			{#if data.services.items.length > 0}
				{#each data.services.items as service, idx (service.label)}
					<ServiceCard {service} index={idx + 1} />
				{/each}
			{:else}
				<p class="border-b border-border-subtle py-8 text-sm text-ink-muted">
					Daftar layanan sedang diperbarui. Silakan buka halaman
					<a
						href={data.services.action.target.href}
						class="inline-flex min-h-11 items-center font-semibold text-komdigi-link underline underline-offset-4 hover:text-komdigi-blue"
					>
						katalog layanan
					</a>.
				</p>
			{/if}
		</div>

		<!-- Zone 4: High-Contrast Emergency Dispatch Anchor -->
		<div class="mt-12 sm:mt-14 lg:mt-20">
			<Complaint data={data.complaint} />
		</div>

		<!-- Zone 5: Institutional Source Colophon -->
		<footer
			class="mt-10 flex items-start gap-3.5 border-t border-border-subtle pt-6 text-ink-body sm:mt-12 sm:items-center sm:gap-4"
		>
			<span
				class="grid size-9 shrink-0 place-items-center rounded-full bg-surface-soft text-komdigi-blue"
				aria-hidden="true"
			>
				<ShieldCheck size={18} strokeWidth={1.75} />
			</span>
			<div class="min-w-0 space-y-1 text-xs leading-relaxed sm:space-y-0.5 sm:text-sm">
				<p>
					Sumber data:
					<a
						href={data.dataSource.url}
						target={isExternalSource ? '_blank' : undefined}
						rel={isExternalSource ? 'noopener noreferrer' : undefined}
						class="font-semibold text-komdigi-link underline decoration-komdigi-link/60 underline-offset-4 transition-colors duration-160 hover:text-komdigi-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue"
					>
						{data.dataSource.documentName}{#if isExternalSource}<span class="sr-only">
								(buka di tab baru)</span
							>{/if}
					</a>
				</p>
				<p class="text-xs font-medium text-ink-muted">
					{data.dataSource.publisher} · {data.dataSource.year}
				</p>
			</div>
		</footer>
	</div>
</section>