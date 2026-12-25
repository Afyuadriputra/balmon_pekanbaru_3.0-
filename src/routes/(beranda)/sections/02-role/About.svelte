<script lang="ts">
	// 01. DEPENDENCIES & STATE
	import { ArrowDown, ArrowRight } from '@lucide/svelte';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import type { RoleData } from '../../data/02-role';

	let { data }: { data: RoleData['about'] } = $props();
	let imgFailed = $state(false);
	const hasImage = $derived(Boolean(data.image?.source.src) && !imgFailed);

	const splitStat = (raw: string) => {
		const m = raw.trim().match(/^([0-9][0-9.,%]*)\s*(.*)$/);
		return m ? { num: m[1], unit: m[2] } : { num: raw.trim(), unit: '' };
	};
</script>

<!-- 02. A. CINEMATIC ABOUT — NASA FULL-BLEED (DENGAN TRANSISI ATAS HALUS) -->
<div class="relative isolate flex min-h-[82svh] w-full flex-col justify-end overflow-hidden bg-[#081927] text-white sm:min-h-[86svh] lg:min-h-[100svh]">
	<div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(circle_at_74%_26%,#1E5B85_0%,#102F46_48%,#081927_100%)]"></div>
	<svg aria-hidden="true" class="pointer-events-none absolute inset-0 size-full opacity-20" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#6FB4E2" stroke-width="1"><circle cx="1060" cy="360" r="140" /><circle cx="1060" cy="360" r="280" /><circle cx="1060" cy="360" r="440" /><path d="M0 680 Q360 590 720 650 T1440 560" /></g></svg>

	{#if hasImage && data.image}
		<img
			src={data.image.source.src} alt={data.image.alt} width={data.image.width ?? 1942} height={data.image.height ?? 809}
			loading="lazy" decoding="async" onerror={() => (imgFailed = true)}
			class="absolute inset-0 size-full object-cover object-center lg:object-[62%_center]"
		/>
	{/if}

	<!-- Scrim bawah & kiri agar teks putih AA+ tanpa menggelapkan seluruh foto -->
	<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-linear-to-t from-[#081927]/95 via-[#081927]/42 to-transparent"></div>
	<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-linear-to-r from-[#081927]/92 via-[#081927]/48 md:via-[#081927]/20 to-transparent"></div>

	<!-- Band transisi halus dari section 1 (putih) -> navbar dinamis -> foto gelap hero -->
	<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-linear-to-b from-white via-white/75 via-[28%] to-transparent sm:h-36 lg:h-44"></div>

	<div class="relative z-20 mx-auto w-full max-w-[1280px] min-w-0 px-4 pb-12 pt-40 sm:px-6 sm:pb-16 sm:pt-44 lg:px-8 lg:pb-20 lg:pt-52">
		<Eyebrow text={data.eyebrow} tone="gold-light" />

		<h2 id="about-title" class="mt-4 max-w-[16ch] text-[clamp(2.2rem,5.2vw,4.35rem)] leading-[1.03] font-bold tracking-[-.035em] text-white">
			{data.title.first}<span class="block text-[#CBE8FA]">{data.title.second}</span>
		</h2>

		<p class="mt-5 max-w-[58ch] text-[15px] leading-[1.68] text-slate-200 sm:text-base">{data.description}</p>

		<div class="mt-8 flex flex-wrap items-center justify-between gap-5">
			<a
				href={data.action.target.href} data-sveltekit-preload-data="hover"
				class="group active-press inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-komdigi-blue px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-komdigi-navy-mid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
			>
				<span>{data.action.label}</span>
				<ArrowRight size={16} strokeWidth={2} aria-hidden="true" class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
			</a>

			<a href="#territory-metrics" class="hidden min-h-11 cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-slate-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex">
				<span>Lihat cakupan wilayah</span>
				<ArrowDown size={15} strokeWidth={1.8} aria-hidden="true" />
			</a>
		</div>
	</div>
</div>

<!-- 03. B. TERRITORIAL METRICS — APPLE MINIMAL (4 + 4 + 4, TANPA KARTU/IKON/GRADIENT) -->
<div id="territory-metrics" class="scroll-mt-20 border-b border-border-light bg-white py-14 sm:py-18 lg:py-20">
	<div class="mx-auto w-full max-w-[1280px] min-w-0 px-4 sm:px-6 lg:px-8">
		<dl class="grid grid-cols-1 divide-y divide-border-light md:grid-cols-3 md:divide-x md:divide-y-0" aria-label="Cakupan dan infrastruktur Balmon Pekanbaru">
			{#each data.territoryMetrics as metric, i (metric.label)}
				{@const stat = splitStat(metric.value)}
				{@const distinctHint = metric.hint && metric.hint.trim() !== metric.value.trim() ? metric.hint : ''}
				<div title={metric.hint} class={['min-w-0', i === 0 ? 'pb-7 md:pb-0 md:pr-8 lg:pr-10' : i === 1 ? 'py-7 md:px-8 md:py-0 lg:px-10' : 'pt-7 md:pl-8 md:pt-0 lg:pl-10']}>
					<dt class="text-sm font-semibold text-[#102F46]">{metric.label}</dt>
					<dd class="mt-2 text-[clamp(2.65rem,4.6vw,4.1rem)] leading-none font-bold tracking-[-.035em] text-komdigi-blue tabular-nums">
						{stat.num}{#if stat.unit}<span class="ml-1.5 text-[clamp(1.25rem,2vw,1.75rem)] font-semibold tracking-tight text-[#102F46]/75">{stat.unit}</span>{/if}
					</dd>
					{#if distinctHint}<p class="mt-2.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">{distinctHint}</p>{/if}
				</div>
			{/each}
		</dl>
	</div>
</div>