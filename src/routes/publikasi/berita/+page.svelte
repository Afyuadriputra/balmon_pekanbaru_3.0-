<script lang="ts">
	import '$lib/internal.css';
	import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from '@lucide/svelte';
	import { resolvePublicationImageSrc } from '$lib/utils/publication-images';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dateFormatter = new Intl.DateTimeFormat('id-ID', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	});
	const formatDate = (value: string) => dateFormatter.format(new Date(`${value}T00:00:00`));
</script>

<svelte:head>
	<title>Berita & Kegiatan | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Berita dan publikasi resmi terkait spektrum frekuensi radio dan layanan infrastruktur digital."
	/>
	{#if data.articles[0]?.image?.source?.src}
		<link
			rel="preload"
			as="image"
			href={resolvePublicationImageSrc(data.articles[0].image.source.src)}
			fetchpriority="high"
		/>
	{/if}
</svelte:head>

<div class="internal-page">
	<div class="page-width">
		<!-- BREADCRUMB -->
		<nav class="pt-5 sm:pt-7" aria-label="Jejak halaman">
			<a
				href="/publikasi"
				class="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1761A0] transition-colors duration-160 hover:text-[#006FB4]"
			>
				<ArrowLeft
					size={16}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:-translate-x-0.5 motion-reduce:transform-none"
					aria-hidden="true"
				/>
				Kembali ke Publikasi
			</a>
		</nav>

		<!-- HEADER -->
		<header class="page-header grid gap-6 lg:grid-cols-[5fr_8fr] lg:gap-14">
			<div><p class="eyebrow">Arsip publikasi</p></div>

			<div class="max-w-[65ch]">
				<h1>Berita & Kegiatan</h1>
				<p class="intro">
					Berita resmi mengenai pengawasan spektrum, pelayanan publik, organisasi, dan perkembangan
					infrastruktur digital.
				</p>
			</div>
		</header>

		<!-- ARCHIVE -->
		<section class="border-t border-[#DCE7EE]" aria-label="Daftar berita">
			{#each data.articles as article, index (article.id)}
				<article
					class="grid gap-5 border-b border-[#DCE7EE] py-7 sm:py-8 lg:grid-cols-[5fr_8fr] lg:gap-10"
				>
					<div>
						{#if article.image}
							<a
								href={`/publikasi/berita/${article.slug}`}
								class="group block overflow-hidden rounded-2xl bg-[#E7EFF3]"
								aria-label={`Baca ${article.title}`}
							>
								<img
									src={resolvePublicationImageSrc(article.image.source.src)}
									alt={article.image.alt}
									width="640"
									height="360"
									loading={index === 0 ? 'eager' : 'lazy'}
									fetchpriority={index === 0 ? 'high' : 'auto'}
									decoding="async"
									class="aspect-[16/9] size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.012]"
								/>
							</a>
						{:else}
							<div class="hidden h-full min-h-40 border-l-2 border-[#DCE7EE] pl-5 lg:block">
								<p class="eyebrow">{String(index + 1).padStart(2, '0')}</p>
							</div>
						{/if}
					</div>

					<div class="flex min-w-0 flex-col justify-center">
						<p class="meta">{article.category} · {formatDate(article.publishedAt)}</p>

						<h2 class="mt-3 !text-xl sm:!text-2xl">
							<a href={`/publikasi/berita/${article.slug}`} class="hover:text-[#006FB4]"
								>{article.title}</a
							>
						</h2>

						<p class="mt-3 max-w-[65ch] text-[#526572]">{article.excerpt}</p>

						<div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
							<a
								class="action-link group inline-flex items-center gap-1.5"
								href={`/publikasi/berita/${article.slug}`}
							>
								Baca artikel
								<ArrowUpRight
									size={14}
									class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transform-none"
									aria-hidden="true"
								/>
							</a>

							<a
								href={article.source.url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex min-h-11 items-center gap-1.5 text-xs font-medium text-[#526572] hover:text-[#006FB4]"
							>
								Sumber: {article.source.label}
								<ExternalLink size={13} aria-hidden="true" />
							</a>
						</div>
					</div>
				</article>
			{:else}
				<div class="py-12">
					<h2>Belum ada berita tersedia</h2>
					<p class="mt-2 text-[#526572]">
						Publikasi akan ditampilkan setelah sumber resmi tersedia.
					</p>
				</div>
			{/each}
		</section>

		<!-- NEXT ACTION -->
		<section
			class="grid items-end gap-6 border-t border-[#DCE7EE] py-10 sm:py-12 lg:grid-cols-[8fr_5fr]"
		>
			<div>
				<p class="eyebrow mb-3">Literasi publik</p>
				<h2>Pelajari penggunaan spektrum</h2>
				<p class="mt-3 max-w-[58ch] text-[#526572]">
					Pahami konsep dan aturan penggunaan spektrum melalui materi berbasis sumber resmi.
				</p>
			</div>

			<div class="lg:text-right">
				<a class="action-link group" href="/edukasi">
					Buka materi edukasi
					<ArrowRight
						size={14}
						class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
						aria-hidden="true"
					/>
				</a>
			</div>
		</section>
	</div>
</div>

<style>
	article:nth-of-type(n + 3) {
		content-visibility: auto;
		contain-intrinsic-size: auto 340px;
	}
</style>
