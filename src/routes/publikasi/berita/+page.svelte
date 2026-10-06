<script lang="ts">
	import '$lib/internal.css';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head
	><title>Berita & Kegiatan | Balmon Pekanbaru</title><meta
		name="description"
		content="Berita dan dokumentasi kegiatan pengawasan spektrum serta pelayanan publik Balmon Pekanbaru."
	/></svelte:head
>

<div class="internal-page">
	<div class="page-width">
		<nav aria-label="Jejak halaman"><a class="action-link" href="/publikasi">Kembali ke publikasi</a></nav>
		<header class="page-header mt-5">
			<p class="eyebrow">Arsip publikasi</p>
			<h1>Berita & Kegiatan</h1>
			<p class="intro">
				Dokumentasi pelaksanaan tugas pengawasan, observasi spektrum, dan pelayanan publik Balai Monitor Spektrum Frekuensi Radio Kelas I
				Pekanbaru.
			</p>
		</header>
		<div class="mt-4">
			{#each data.articles as article, index}<article class="news-row">
					<a href="/publikasi/berita/{article.slug}" class="block" aria-label={'Baca ' + article.title}
						><img
							src={article.image.source.src}
							alt={article.image.alt}
							width="960"
							height="540"
							loading={index === 0 ? 'eager' : 'lazy'}
							fetchpriority={index === 0 ? 'high' : 'auto'}
							decoding="async"
							class="news-image"
						/></a
					>
					<div class="measure">
						<p class="meta">{article.category} · {article.publishedAt}</p>
						<h2 class="mt-3 !text-xl sm:!text-2xl">
							<a class="hover:text-[#006FB4]" href="/publikasi/berita/{article.slug}">{article.title}</a>
						</h2>
						<p class="mt-3">{article.excerpt}</p>
						<a class="action-link mt-3" href="/publikasi/berita/{article.slug}"
							>Baca artikel<span class="sr-only">: {article.title}</span></a
						>
					</div>
				</article>
			{:else}<p class="py-8">Belum ada berita tersedia.</p>{/each}
		</div>
		<div class="next-action">
			<h2>Pelajari penggunaan spektrum</h2>
			<a class="action-link" href="/edukasi">Buka materi edukasi</a>
		</div>
	</div>
</div>
