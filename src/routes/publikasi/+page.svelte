<script lang="ts">
	import type { PageProps } from './$types';
	import {
		ArrowRight,
		BookOpen,
		Calendar,
		Newspaper,
		RadioTower,
		ShieldCheck,
		TriangleAlert,
		Waves
	} from '@lucide/svelte';

	let { data }: PageProps = $props();
	const latestNews = $derived(data.latestNews);
	const educationTopics = $derived(data.educationTopics);

	const icons = {
		waves: Waves,
		'triangle-alert': TriangleAlert,
		'radio-tower': RadioTower,
		'shield-check': ShieldCheck
	} as const;
</script>

<svelte:head>
	<title>Portal Publikasi & Kegiatan | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Pusat rilis berita terkini, dokumentasi kegiatan teknis pengukuran, sosialisasi, dan literasi spektrum frekuensi radio Balmon Pekanbaru."
	/>
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<header class="border-b border-[#E3EBF0] pb-8 sm:pb-10">
			<div class="flex items-center gap-2.5">
				<span class="h-4 w-1 rounded-full bg-[#C7942F]" aria-hidden="true"></span>
				<p class="text-[10px] font-bold tracking-[.16em] text-[#174F82] uppercase sm:text-[11px]">
					Pusat Informasi & Media
				</p>
			</div>

			<h1
				class="mt-3 text-[clamp(1.85rem,4vw,2.85rem)] leading-[1.1] font-semibold tracking-[-.04em] text-[#102F46]"
			>
				Publikasi & Literasi Publik
			</h1>

			<p class="mt-3 max-w-[800px] text-[13px] leading-[1.7] text-[#526977] sm:text-[14px]">
				Dapatkan informasi akurat mengenai pengawasan spektrum frekuensi radio di Riau, siaran pers resmi, agenda sosialisasi, serta materi literasi tertib telekomunikasi.
			</p>

			<!-- Quick Nav Links -->
			<nav aria-label="Navigasi portal publikasi" class="mt-6 flex flex-wrap gap-2 pt-2">
				<a
					href="/publikasi/berita"
					class="rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#174F82] transition hover:border-[#174F82] hover:bg-[#F3F7F9]"
				>
					Semua Berita & Kegiatan
				</a>
				<a
					href="/edukasi"
					class="rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#174F82] transition hover:border-[#174F82] hover:bg-[#F3F7F9]"
				>
					Materi Edukasi Spektrum
				</a>
			</nav>
		</header>

		<!-- Section 1: Berita Terkini -->
		<section aria-labelledby="heading-berita-terkini" class="mt-10 sm:mt-12">
			<div class="flex items-end justify-between gap-4">
				<div>
					<span class="text-[10px] font-bold tracking-[.14em] text-[#174F82] uppercase">
						Kabar Balmon
					</span>
					<h2
						id="heading-berita-terkini"
						class="mt-1 text-[20px] font-semibold tracking-[-.025em] text-[#102F46] sm:text-[24px]"
					>
						Berita & Kegiatan Terbaru
					</h2>
				</div>
				<a
					href="/publikasi/berita"
					class="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#174F82] transition hover:text-[#0A3258]"
				>
					Lihat Semua
					<ArrowRight size={14} />
				</a>
			</div>

			<div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each latestNews as item}
					<article class="flex flex-col overflow-hidden rounded-2xl border border-[#E3EBF0] bg-white shadow-[0_4px_20px_rgba(16,47,70,.03)] transition hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(16,47,70,.07)]">
						<div class="aspect-[16/9] w-full overflow-hidden bg-[#EDF4F8]">
							<img
								src={item.image.source.type === 'file' ? item.image.source.src : item.image.source.src}
								alt={item.image.alt || item.title}
								loading="lazy"
								class="size-full object-cover transition duration-300 hover:scale-105"
							/>
						</div>

						<div class="flex flex-1 flex-col p-5">
							<div class="flex items-center justify-between text-[11px] text-[#788B96]">
								<span class="rounded bg-[#EDF4F8] px-2 py-0.5 font-semibold text-[#174F82]">
									{item.category}
								</span>
								<div class="flex items-center gap-1">
									<Calendar size={13} />
									<span>{item.publishedAt}</span>
								</div>
							</div>

							<h3 class="mt-3 text-[15px] font-semibold leading-[1.4] text-[#102F46]">
								<a href="/publikasi/berita/{item.slug}" class="hover:text-[#174F82]">
									{item.title}
								</a>
							</h3>

							<p class="mt-2.5 line-clamp-3 text-[12.5px] leading-[1.6] text-[#526977]">
								{item.excerpt}
							</p>

							<div class="mt-auto pt-4">
								<a
									href="/publikasi/berita/{item.slug}"
									class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#174F82] hover:text-[#0A3258]"
								>
									Baca Selengkapnya
									<ArrowRight size={13} />
								</a>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</section>

		<!-- Section 2: Edukasi Spektrum Teaser -->
		<section aria-labelledby="heading-edukasi-teaser" class="mt-14 sm:mt-16">
			<div class="flex items-end justify-between gap-4">
				<div>
					<span class="text-[10px] font-bold tracking-[.14em] text-[#C7942F] uppercase">
						Literasi Publik
					</span>
					<h2
						id="heading-edukasi-teaser"
						class="mt-1 text-[20px] font-semibold tracking-[-.025em] text-[#102F46] sm:text-[24px]"
					>
						Edukasi Pemanfaatan Spektrum Radio
					</h2>
				</div>
				<a
					href="/edukasi"
					class="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#174F82] transition hover:text-[#0A3258]"
				>
					Buka Materi Edukasi
					<ArrowRight size={14} />
				</a>
			</div>

			<div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{#each educationTopics as topic}
					{@const IconComponent = icons[topic.icon as keyof typeof icons] ?? RadioTower}
					<div class="rounded-xl border border-[#E3EBF0] bg-white p-5 transition hover:border-[#174F82]/30">
						<span class="grid size-10 place-items-center rounded-lg bg-[#EDF4F8] text-[#174F82]">
							<IconComponent size={20} strokeWidth={1.8} />
						</span>
						<h3 class="mt-3.5 text-[14px] font-semibold text-[#102F46]">
							{topic.title}
						</h3>
						<p class="mt-2 text-[12px] leading-[1.6] text-[#526977]">
							{topic.summary}
						</p>
					</div>
				{/each}
			</div>
		</section>
	</div>
</div>

