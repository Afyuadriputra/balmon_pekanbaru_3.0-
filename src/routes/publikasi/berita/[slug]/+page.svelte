<script lang="ts">
	import '$lib/internal.css';
	import { ArrowLeft, ExternalLink, Play } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import { Separator } from '$lib/components/ui/separator';
	import { resolvePublicationImageSrc } from '$lib/utils/publication-images';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const article = $derived(data.article);

	const publishedAt = $derived(
		new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(
			new Date(`${article.publishedAt}T00:00:00`)
		)
	);
</script>

<svelte:head>
	<title>{article.title} | Balmon Pekanbaru</title>
	<meta name="description" content={article.excerpt} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={article.title} />
	<meta property="og:description" content={article.excerpt} />
	{#if article.image}
		<meta property="og:image" content={article.image.source.src} />
		<link
			rel="preload"
			as="image"
			href={resolvePublicationImageSrc(article.image.source.src)}
			fetchpriority="high"
		/>
	{/if}
</svelte:head>

<div class="internal-page">
	<article class="page-width !max-w-[1120px]">
		<!-- BACK -->
		<nav class="mx-auto max-w-[65ch] pt-5 sm:pt-7" aria-label="Jejak halaman">
			<a
				href="/publikasi/berita"
				class="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1761A0] transition-colors duration-160 hover:text-[#006FB4]"
			>
				<ArrowLeft
					size={16}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:-translate-x-0.5 motion-reduce:transform-none"
					aria-hidden="true"
				/>
				Kembali ke Berita & Kegiatan
			</a>
		</nav>

		<!-- ARTICLE HEADER -->
		<header class="mx-auto max-w-[65ch] pt-7 sm:pt-10">
			<p class="meta">{article.category} · {publishedAt}</p>

			<h1 class="!mt-4 !max-w-none !text-[clamp(2rem,6vw,4rem)] !leading-[.98] !tracking-[-.045em]">
				{article.title}
			</h1>

			<p class="intro !mt-5 !text-[clamp(1rem,2.5vw,1.2rem)]">{article.excerpt}</p>

			<div class="mt-6 flex flex-wrap items-center gap-3">
				<span class="text-xs text-[#526572]">Sumber: {article.source.publisher}</span>

				<a
					href={article.source.url}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#006FB4] hover:underline"
				>
					Buka sumber resmi
					<ExternalLink size={14} aria-hidden="true" />
				</a>
			</div>
		</header>

		<!-- MEDIA -->
		{#if article.image}
			<figure class="my-8 sm:my-10">
				<img
					src={resolvePublicationImageSrc(article.image.source.src)}
					alt={article.image.alt}
					width="1120"
					height="630"
					loading="eager"
					fetchpriority="high"
					decoding="async"
					class="aspect-[16/9] w-full rounded-[22px] bg-[#E7EFF3] object-cover"
				/>

				{#if article.image.alt}
					<figcaption class="mx-auto mt-3 max-w-[65ch] text-xs text-[#526572]">
						{article.image.alt}
					</figcaption>
				{/if}
			</figure>
		{/if}

		<!-- ARTICLE BODY -->
		<div class="editorial-copy mx-auto max-w-[65ch] text-[1rem] text-[#17344A] sm:text-[1.05rem]">
			{#each article.content as paragraph, index (index)}
				<p>{paragraph}</p>
			{/each}
		</div>

		<!-- OPTIONAL VIDEO -->
		{#if article.video}
			<Separator class="mx-auto my-10 max-w-[65ch] bg-[#DCE7EE]" />

			<div class="mx-auto max-w-[65ch]">
				<p class="eyebrow mb-3">Video terkait</p>

				{#if article.video.source.type === 'youtube'}
					<a
						href={article.video.source.url}
						target="_blank"
						rel="noopener noreferrer"
						class="group relative block aspect-video overflow-hidden rounded-[20px] bg-[#102F46]"
						aria-label={article.video.ariaLabel}
					>
						<img
							src={article.video.source.thumbnail.source.src}
							alt={article.video.source.thumbnail.alt}
							loading="lazy"
							decoding="async"
							class="size-full object-cover opacity-75 transition-opacity group-hover:opacity-60"
						/>

						<span class="absolute inset-0 grid place-items-center">
							<span class="grid size-14 place-items-center rounded-full bg-white text-[#123F69]">
								<Play size={18} fill="currentColor" aria-hidden="true" />
							</span>
						</span>
					</a>
				{/if}
			</div>
		{/if}

		<!-- SOURCE / FOOTER -->
		<footer class="mx-auto mt-10 max-w-[65ch] border-t border-[#DCE7EE] py-8">
			<div class="grid gap-6 sm:grid-cols-[8fr_5fr] sm:items-end">
				<div>
					<p class="eyebrow mb-2">Verifikasi informasi</p>
					<p class="text-sm text-[#526572]">
						Artikel ini disusun berdasarkan publikasi dari {article.source.publisher}.
					</p>
				</div>

				<div class="flex flex-wrap gap-4 sm:justify-end">
					<Button href="/publikasi/berita" variant="outline" class="min-h-11">Daftar berita</Button>

					<a
						href={article.source.url}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-11 items-center gap-2 font-semibold text-[#006FB4] hover:underline"
					>
						Sumber resmi
						<ExternalLink size={14} aria-hidden="true" />
					</a>
				</div>
			</div>
		</footer>
	</article>
</div>
