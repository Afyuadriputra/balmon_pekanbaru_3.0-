<script lang="ts">
	import '$lib/internal.css';
	import { ArrowRight, ExternalLink } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import { Separator } from '$lib/components/ui/separator';
	import { resolvePublicationImageSrc } from '$lib/utils/publication-images';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const featured = $derived(data.latestNews.find((item) => item.image) ?? data.latestNews[0]);
	const secondary = $derived(data.latestNews.filter((item) => item.id !== featured?.id));
	const formatDate = (value: string) =>
		new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(
			new Date(`${value}T00:00:00`)
		);
</script>

<svelte:head>
	<title>Publikasi | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Berita resmi, kegiatan, dan materi edukasi spektrum frekuensi radio."
	/>
</svelte:head>

<div class="internal-page">
	<div class="page-width">
		<nav aria-label="Jejak halaman" class="breadcrumb-nav">
			<a href="/">Beranda</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">Publikasi</span>
		</nav>
		<!-- HEADER -->
		<header class="page-header grid gap-6 lg:grid-cols-[5fr_8fr] lg:gap-14">
			<div><p class="eyebrow">Publikasi</p></div>

			<div class="max-w-[65ch]">
				<h1>Berita, kegiatan & edukasi spektrum</h1>
				<p class="intro">
					Informasi resmi dan materi edukasi mengenai pengelolaan, pengawasan, dan pemanfaatan
					spektrum frekuensi radio.
				</p>

				<nav class="mt-6 flex flex-wrap gap-3" aria-label="Jelajahi publikasi">
					<Button href="/publikasi/berita" class="primary-action group min-h-11">
						Berita & kegiatan
						<ArrowRight
							class="size-4 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
							aria-hidden="true"
						/>
					</Button>
					<a
						href="/edukasi"
						class="inline-flex min-h-11 items-center font-semibold text-[#1761A0] hover:underline"
					>
						Edukasi spektrum
					</a>
				</nav>
			</div>
		</header>

		<!-- LATEST NEWS -->
		<section
			class="border-t border-[#DCE7EE] py-10 sm:py-12 lg:py-16"
			aria-labelledby="berita-title"
		>
			<header class="mb-7 flex items-end justify-between gap-4">
				<div>
					<p class="eyebrow mb-2">Publikasi resmi</p>
					<h2 id="berita-title">Berita terbaru</h2>
				</div>

				<a
					href="/publikasi/berita"
					class="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1761A0] hover:underline"
				>
					Semua berita
					<ArrowRight
						size={15}
						class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
						aria-hidden="true"
					/>
				</a>
			</header>

			{#if featured}
				<article class="grid gap-7 lg:grid-cols-[8fr_5fr] lg:gap-10">
					{#if featured.image}
						<a
							href={`/publikasi/berita/${featured.slug}`}
							class="group block overflow-hidden rounded-[22px] bg-[#E7EFF3]"
						>
							<img
								src={resolvePublicationImageSrc(featured.image.source.src)}
								alt={featured.image.alt}
								width="960"
								height="540"
								loading="eager"
								fetchpriority="high"
								decoding="async"
								class="aspect-[16/9] size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.012]"
							/>
						</a>
					{/if}

					<div class="flex min-w-0 flex-col justify-center">
						<p class="meta">{featured.category} · {formatDate(featured.publishedAt)}</p>

						<h3 class="mt-3 !text-[clamp(1.5rem,4vw,2.2rem)] !leading-[1.05]">
							<a href={`/publikasi/berita/${featured.slug}`} class="hover:text-[#006FB4]"
								>{featured.title}</a
							>
						</h3>

						<p class="mt-4 max-w-[60ch] text-[#526572]">{featured.excerpt}</p>

						<div class="mt-5 flex flex-wrap items-center gap-5">
							<a class="action-link group" href={`/publikasi/berita/${featured.slug}`}>
								Baca berita
								<ArrowRight
									class="size-3.5 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
									aria-hidden="true"
								/>
							</a>

							<a
								href={featured.source.url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex min-h-11 items-center gap-1.5 text-xs font-medium text-[#526572] hover:text-[#006FB4]"
							>
								{featured.source.label}
								<ExternalLink size={13} aria-hidden="true" />
							</a>
						</div>
					</div>
				</article>
			{/if}

			{#if secondary.length}
				<Separator class="my-8 bg-[#DCE7EE]" />

				<div class="grid gap-x-8 gap-y-0 sm:grid-cols-2">
					{#each secondary as item (item.id)}
						<article class="border-b border-[#DCE7EE] py-6 first:pt-0">
							<p class="meta">{item.category} · {formatDate(item.publishedAt)}</p>
							<h3 class="mt-2">
								<a href={`/publikasi/berita/${item.slug}`} class="hover:text-[#006FB4]"
									>{item.title}</a
								>
							</h3>
							<p class="mt-3 line-clamp-3 text-[#526572]">{item.excerpt}</p>

							<a class="action-link group mt-4" href={`/publikasi/berita/${item.slug}`}>
								Baca berita
								<ArrowRight
									class="size-3.5 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
									aria-hidden="true"
								/>
								<span class="sr-only">: {item.title}</span>
							</a>
						</article>
					{/each}
				</div>
			{/if}
		</section>

		<!-- EDUCATION -->
		<section
			class="border-t border-[#DCE7EE] py-10 sm:py-12 lg:py-16"
			aria-labelledby="edukasi-title"
		>
			<div class="grid gap-10 lg:grid-cols-[5fr_8fr] lg:gap-14">
				<div>
					<p class="eyebrow mb-3">Literasi publik</p>
					<h2 id="edukasi-title">Memahami spektrum radio</h2>
					<p class="mt-3 max-w-sm text-[#526572]">
						Pelajari konsep, aturan, dan isu spektrum melalui materi yang merujuk sumber pemerintah
						resmi.
					</p>

					<Button class="primary-action group mt-6 min-h-11" href="/edukasi">
						Jelajahi edukasi
						<ArrowRight
							class="size-4 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
							aria-hidden="true"
						/>
					</Button>
				</div>

				<ul class="divide-y divide-[#DCE7EE]">
					{#each data.educationTopics.slice(0, 5) as topic, index (topic.slug)}
						<li class="grid grid-cols-[2rem_1fr] gap-4 py-5 first:pt-0">
							<span class="text-xs font-semibold text-[#006FB4]" aria-hidden="true">
								{String(index + 1).padStart(2, '0')}
							</span>

							<div>
								<h3>
									<a href={`/edukasi#${topic.slug}`} class="hover:text-[#006FB4]">{topic.title}</a>
								</h3>
								<p class="mt-2 text-[#526572]">{topic.summary}</p>
								<p class="mt-3 text-xs text-[#526572]">Sumber: {topic.source.label}</p>
							</div>
						</li>
					{/each}
				</ul>
			</div>
		</section>
	</div>
</div>
