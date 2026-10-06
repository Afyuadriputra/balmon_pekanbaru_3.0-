<script lang="ts">
	import '$lib/internal.css';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const article = $derived(data.article);
</script>

<svelte:head
	><title>{article.title} | Balmon Pekanbaru</title><meta name="description" content={article.excerpt} /><meta
		property="og:type"
		content="article"
	/><meta property="og:title" content={article.title} /><meta property="og:description" content={article.excerpt} /></svelte:head
>

<div class="internal-page">
	<article class="page-width !max-w-[1040px]">
		<nav class="mx-auto max-w-[68ch]" aria-label="Jejak halaman">
			<a class="action-link" href="/publikasi/berita">Kembali ke berita & kegiatan</a>
		</nav>
		<header class="mx-auto mt-6 max-w-[68ch]">
			<p class="meta">{article.category} · {article.publishedAt}</p>
			<h1 class="!max-w-none">{article.title}</h1>
			<p class="intro !text-lg">{article.excerpt}</p>
		</header>
		<figure class="my-8">
			<img
				src={article.image.source.src}
				alt={article.image.alt}
				width="1040"
				height="585"
				loading="eager"
				fetchpriority="high"
				decoding="async"
				class="news-image"
			/>{#if article.image.alt}<figcaption class="meta mt-3">{article.image.alt}</figcaption>{/if}
		</figure>
		<div class="mx-auto max-w-[68ch] space-y-6 leading-[1.85]">
			{#each article.content as paragraph}<p>{paragraph}</p>{/each}
		</div>
		<footer class="mx-auto mt-10 max-w-[68ch] border-t border-[#DCE7EE] pt-6">
			<a class="action-link" href="/publikasi/berita">Kembali ke daftar berita</a><a class="action-link ml-0 sm:ml-6" href="/publikasi"
				>Jelajahi publikasi lainnya</a
			>
		</footer>
	</article>
</div>
