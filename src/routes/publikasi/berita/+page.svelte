<script lang="ts">
	import type { PageProps } from './$types';
	import { ArrowLeft, ArrowRight, Calendar, Newspaper, Tag } from '@lucide/svelte';

	let { data }: PageProps = $props();
	const articles = $derived(data.articles);

	let selectedCategory = $state('semua');

	const categories = $derived([
		'semua',
		...Array.from(new Set(articles.map((a) => a.category)))
	]);

	const filteredArticles = $derived(
		selectedCategory === 'semua'
			? articles
			: articles.filter((a) => a.category === selectedCategory)
	);
</script>

<svelte:head>
	<title>Berita & Kegiatan | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Kumpulan berita, rilis kegiatan pengukuran spektrum, sosialisasi, dan penertiban frekuensi radio oleh Balmon Pekanbaru di Riau."
	/>
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
		<!-- Back Button -->
		<a
			href="/publikasi"
			class="inline-flex items-center gap-2 text-[12px] font-semibold text-[#174F82] transition hover:text-[#0A3258]"
		>
			<ArrowLeft size={14} />
			Kembali ke Portal Publikasi
		</a>

		<!-- Header -->
		<header class="mt-6 border-b border-[#E3EBF0] pb-8">
			<div class="flex items-center gap-2.5">
				<span class="h-4 w-1 rounded-full bg-[#C7942F]" aria-hidden="true"></span>
				<p class="text-[10px] font-bold tracking-[.16em] text-[#174F82] uppercase sm:text-[11px]">
					Kabar Terkini
				</p>
			</div>

			<h1
				class="mt-3 text-[clamp(1.85rem,4vw,2.85rem)] leading-[1.1] font-semibold tracking-[-.04em] text-[#102F46]"
			>
				Berita & Kegiatan Resmi
			</h1>

			<p class="mt-3 max-w-[800px] text-[13px] leading-[1.7] text-[#526977] sm:text-[14px]">
				Dokumentasi pelaksanaan tugas pengawasan, observasi spektrum, dan pelayanan publik Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru.
			</p>

			<!-- Filter Kategori -->
			<div class="mt-6 flex flex-wrap gap-2 pt-2">
				{#each categories as cat}
					<button
						type="button"
						onclick={() => (selectedCategory = cat)}
						class={[
							'cursor-pointer rounded-lg px-3.5 py-1.5 text-[11px] font-semibold transition',
							selectedCategory === cat
								? 'bg-[#174F82] text-white shadow-xs'
								: 'border border-[#DCE7EE] bg-white text-[#415763] hover:bg-[#F3F7F9]'
						]}
					>
						{cat === 'semua' ? 'Semua Kategori' : cat}
					</button>
				{/each}
			</div>
		</header>

		<!-- Articles Grid -->
		<div class="mt-10">
			{#if filteredArticles.length === 0}
				<div class="rounded-2xl border border-[#E3EBF0] bg-white p-10 text-center">
					<p class="text-[13px] font-medium text-[#647984]">
						Belum ada artikel untuk kategori ini.
					</p>
				</div>
			{:else}
				<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{#each filteredArticles as article}
						<article class="flex flex-col overflow-hidden rounded-2xl border border-[#E3EBF0] bg-white shadow-[0_4px_20px_rgba(16,47,70,.03)] transition hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(16,47,70,.07)]">
							<div class="aspect-[16/9] w-full overflow-hidden bg-[#EDF4F8]">
								<img
									src={article.image.source.type === 'file' ? article.image.source.src : article.image.source.src}
									alt={article.image.alt || article.title}
									loading="lazy"
									class="size-full object-cover transition duration-300 hover:scale-105"
								/>
							</div>

							<div class="flex flex-1 flex-col p-5">
								<div class="flex items-center justify-between text-[11px] text-[#788B96]">
									<span class="rounded bg-[#EDF4F8] px-2 py-0.5 font-semibold text-[#174F82]">
										{article.category}
									</span>
									<div class="flex items-center gap-1">
										<Calendar size={13} />
										<span>{article.publishedAt}</span>
									</div>
								</div>

								<h2 class="mt-3 text-[15px] font-semibold leading-[1.4] text-[#102F46]">
									<a href="/publikasi/berita/{article.slug}" class="hover:text-[#174F82]">
										{article.title}
									</a>
								</h2>

								<p class="mt-2.5 line-clamp-3 text-[12.5px] leading-[1.6] text-[#526977]">
									{article.excerpt}
								</p>

								<div class="mt-auto pt-5">
									<a
										href="/publikasi/berita/{article.slug}"
										class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#174F82] transition hover:text-[#0A3258]"
									>
										Baca Artikel Lengkap
										<ArrowRight size={13} />
									</a>
								</div>
							</div>
						</article>
					{/each}
				</div>
			{/if}
		</div>
	</div>
</div>

