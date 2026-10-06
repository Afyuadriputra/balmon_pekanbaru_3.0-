<script lang="ts">
	import '$lib/internal.css';
	import { Button } from '$lib/components/ui/button';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const featured = $derived(data.latestNews[0]);
</script>

<svelte:head
	><title>Publikasi | Balmon Pekanbaru</title><meta
		name="description"
		content="Berita kegiatan dan materi edukasi spektrum frekuensi radio Balmon Pekanbaru."
	/></svelte:head
>

<div class="internal-page">
	<div class="page-width">
		<header class="page-header">
			<p class="eyebrow">Publikasi</p>
			<h1>Berita, kegiatan & edukasi spektrum</h1>
			<nav class="section-links" aria-label="Jelajahi publikasi">
				<a class="section-link" href="/publikasi/berita">Berita & kegiatan</a><a class="section-link" href="/edukasi">Edukasi spektrum</a>
			</nav>
		</header>
		<section class="editorial-section" aria-labelledby="berita-title">
			<h2 id="berita-title" class="mb-6">Berita terbaru</h2>
			{#if featured}<article class="split">
					<a href="/publikasi/berita/{featured.slug}" class="block" aria-label={'Baca ' + featured.title}
						><img
							src={featured.image.source.src}
							alt={featured.image.alt}
							width="960"
							height="540"
							loading="eager"
							decoding="async"
							fetchpriority="high"
							class="news-image"
						/></a
					>
					<div class="measure">
						<p class="meta">{featured.category} · {featured.publishedAt}</p>
						<h3 class="mt-3 !text-2xl"><a href="/publikasi/berita/{featured.slug}" class="hover:text-[#006FB4]">{featured.title}</a></h3>
						<p class="mt-4">{featured.excerpt}</p>
						<a class="action-link mt-4" href="/publikasi/berita/{featured.slug}"
							>Baca berita<span class="sr-only">: {featured.title}</span></a
						>
					</div>
				</article>{/if}
			<div class="mt-8 grid gap-6 sm:grid-cols-2">
				{#each data.latestNews.slice(1) as item}<article class="border-t border-[#DCE7EE] pt-5">
						<p class="meta">{item.category} · {item.publishedAt}</p>
						<h3 class="mt-2"><a class="hover:text-[#006FB4]" href="/publikasi/berita/{item.slug}">{item.title}</a></h3>
						<p class="mt-3">{item.excerpt}</p>
						<a class="action-link mt-3" href="/publikasi/berita/{item.slug}">Baca berita<span class="sr-only">: {item.title}</span></a>
					</article>{/each}
			</div>
			<a class="action-link mt-6" href="/publikasi/berita">Lihat semua berita & kegiatan</a>
		</section>
		<section class="editorial-section split" aria-labelledby="edukasi-title">
			<div>
				<p class="eyebrow mb-3">Literasi publik</p>
				<h2 id="edukasi-title">Memahami spektrum radio</h2>
				<Button class="primary-action mt-5" href="/edukasi">Jelajahi materi edukasi</Button>
			</div>
			<ul class="measure divide-y divide-[#DCE7EE]">
				{#each data.educationTopics as topic}<li class="py-4 first:pt-0">
						<h3><a class="action-link !text-base" href="/edukasi#{topic.slug}">{topic.title}</a></h3>
						<p class="mt-2">{topic.summary}</p>
					</li>{/each}
			</ul>
		</section>
	</div>
</div>
