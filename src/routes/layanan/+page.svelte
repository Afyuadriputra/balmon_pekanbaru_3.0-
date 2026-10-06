<script lang="ts">
	import type { PageProps } from './$types';
	import {
		ArrowRight,
		ArrowUpRight,
		CheckCircle2,
		FileText,
		HelpCircle,
		MessageCircle,
		Radio,
		Ruler,
		TriangleAlert
	} from '@lucide/svelte';

	let { data }: PageProps = $props();
	const services = $derived(data.services);
	const faq = $derived(data.faq);

	const icons = {
		ruler: Ruler,
		radio: Radio,
		'message-circle': MessageCircle,
		'file-text': FileText
	} as const;
</script>

<svelte:head>
	<title>Layanan Publik | Balmon Pekanbaru - KOMDIGI</title>
	<meta
		name="description"
		content="Katalog layanan publik Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru: pengukuran spektrum, perizinan ISR, konsultasi, dan pengaduan gangguan."
	/>
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<header class="border-b border-[#E3EBF0] pb-8 sm:pb-10">
			<div class="flex items-center gap-2.5">
				<span class="h-4 w-1 rounded-full bg-[#C7942F]" aria-hidden="true"></span>
				<p class="text-[10px] font-bold tracking-[.16em] text-[#174F82] uppercase sm:text-[11px]">
					Katalog Layanan Publik
				</p>
			</div>

			<h1
				class="mt-3 text-[clamp(1.85rem,4vw,2.85rem)] leading-[1.1] font-semibold tracking-[-.04em] text-[#102F46]"
			>
				Pengelolaan & Pengawasan Spektrum
			</h1>

			<p class="mt-3 max-w-[800px] text-[13px] leading-[1.7] text-[#526977] sm:text-[14px]">
				Balmon Pekanbaru melayani masyarakat, instansi pemerintah, dan pelaku industri telekomunikasi untuk memastikan spektrum frekuensi radio di Provinsi Riau tertib, aman, dan berdaya guna.
			</p>

			<!-- Anchor Nav -->
			<nav aria-label="Navigasi layanan" class="mt-6 flex flex-wrap gap-2 pt-2">
				{#each services as svc}
					<a
						href="#{svc.slug}"
						class="rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#174F82] transition hover:border-[#174F82] hover:bg-[#F3F7F9]"
					>
						{svc.title}
					</a>
				{/each}
				<a
					href="#faq"
					class="rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#174F82] transition hover:border-[#174F82] hover:bg-[#F3F7F9]"
				>
					FAQ Layanan
				</a>
			</nav>
		</header>

		<!-- Highlight Banner: Pengaduan Gangguan -->
		<section
			aria-labelledby="banner-aduan"
			class="mt-8 overflow-hidden rounded-2xl border border-[#DCE7EE] bg-gradient-to-br from-[#102F46] to-[#0A436D] p-6 text-white shadow-lg sm:p-8"
		>
			<div class="flex flex-col justify-between gap-6 md:flex-row md:items-center">
				<div class="max-w-[680px]">
					<div class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#80D7FF] uppercase">
						<TriangleAlert size={13} class="text-[#80D7FF]" />
						Layanan Prioritas Cepat · Bebas Biaya
					</div>
					<h2 id="banner-aduan" class="mt-3 text-[20px] font-semibold tracking-[-.02em] text-white sm:text-[24px]">
						Pengaduan Gangguan (Interferensi) Frekuensi Radio
					</h2>
					<p class="mt-2 text-[13px] leading-[1.65] text-white/80 sm:text-[14px]">
						Mengalami gangguan pada frekuensi penerbangan, maritim, seluler, atau dinas radio berizin? Balmon Pekanbaru siap menelusuri dan menertibkan sumber gangguan di seluruh Provinsi Riau.
					</p>
				</div>
				<div class="shrink-0">
					<a
						href="/layanan/pengaduan-gangguan"
						class="inline-flex items-center gap-2 rounded-xl bg-[#C7942F] px-5 py-3 text-[12px] font-bold text-white shadow-md transition hover:bg-[#b08125] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
					>
						Ajukan Pengaduan Sekarang
						<ArrowRight size={14} />
					</a>
				</div>
			</div>
		</section>

		<!-- Services List -->
		<div class="mt-12 space-y-10 sm:mt-16 sm:space-y-12">
			{#each services as service}
				{@const IconComponent = icons[service.icon as keyof typeof icons] ?? FileText}
				<section
					id={service.slug}
					aria-labelledby="heading-{service.slug}"
					class="scroll-mt-24 rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-8 lg:p-10"
				>
					<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
						<div class="flex items-start gap-4">
							<span class="grid size-12 shrink-0 place-items-center rounded-xl bg-[#EDF4F8] text-[#174F82]">
								<IconComponent size={24} strokeWidth={1.8} />
							</span>
							<div>
								<span class="text-[10px] font-bold tracking-[.14em] text-[#C7942F] uppercase">
									Layanan Resmi
								</span>
								<h2
									id="heading-{service.slug}"
									class="mt-1 text-[20px] font-semibold tracking-[-.025em] text-[#102F46] sm:text-[22px]"
								>
									{service.title}
								</h2>
								<p class="mt-2 text-[13.5px] leading-[1.7] text-[#526977]">
									{service.description}
								</p>
							</div>
						</div>

						{#if service.officialUrl}
							<a
								href={service.officialUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#CCDCE6] px-3.5 py-2 text-[11px] font-semibold text-[#174F82] transition hover:bg-[#F3F7F9]"
							>
								Portal Resmi Ditjen SDPPI
								<ArrowUpRight size={14} />
							</a>
						{/if}
					</div>

					<!-- Details Grid: Requirements & Steps -->
					<div class="mt-8 grid gap-6 border-t border-[#EAEFF3] pt-6 md:grid-cols-2">
						{#if service.requirements && service.requirements.length > 0}
							<div class="rounded-xl bg-[#F7FAFC] p-5">
								<h3 class="text-[12px] font-bold tracking-[.1em] text-[#174F82] uppercase">
									Persyaratan Dokumen
								</h3>
								<ul class="mt-3 space-y-2.5">
									{#each service.requirements as req}
										<li class="flex items-start gap-2.5 text-[12.5px] leading-[1.6] text-[#415763]">
											<CheckCircle2 size={16} class="mt-0.5 shrink-0 text-[#178239]" />
											<span>{req}</span>
										</li>
									{/each}
								</ul>
							</div>
						{/if}

						{#if service.steps && service.steps.length > 0}
							<div class="rounded-xl bg-[#F7FAFC] p-5">
								<h3 class="text-[12px] font-bold tracking-[.1em] text-[#174F82] uppercase">
									Alur Pelaksanaan
								</h3>
								<ol class="mt-3 space-y-2.5">
									{#each service.steps as step, idx}
										<li class="flex items-start gap-3 text-[12.5px] leading-[1.6] text-[#415763]">
											<span class="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E2ECF2] text-[10px] font-bold text-[#174F82]">
												{idx + 1}
											</span>
											<span>{step}</span>
										</li>
									{/each}
								</ol>
							</div>
						{/if}
					</div>
				</section>
			{/each}

			<!-- FAQ Section -->
			<section
				id="faq"
				aria-labelledby="heading-faq"
				class="scroll-mt-24 rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-8 lg:p-10"
			>
				<div class="flex items-center gap-3">
					<span class="grid size-10 place-items-center rounded-xl bg-[#FFF6E6] text-[#C7942F]">
						<HelpCircle size={20} />
					</span>
					<div>
						<span class="text-[10px] font-bold tracking-[.14em] text-[#C7942F] uppercase">
							Pusat Bantuan
						</span>
						<h2 id="heading-faq" class="text-[20px] font-semibold tracking-[-.025em] text-[#102F46] sm:text-[22px]">
							Frequently Asked Questions (FAQ)
						</h2>
					</div>
				</div>

				<div class="mt-8 space-y-4">
					{#each faq as item}
						<div class="rounded-xl border border-[#EAEFF3] p-5 transition hover:border-[#174F82]/25">
							<h3 class="text-[14px] font-semibold text-[#102F46] sm:text-[15px]">
								{item.question}
							</h3>
							<p class="mt-2.5 text-[13px] leading-[1.7] text-[#526977]">
								{item.answer}
							</p>
						</div>
					{/each}
				</div>
			</section>
		</div>
	</div>
</div>
