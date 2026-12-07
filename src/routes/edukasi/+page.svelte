<script lang="ts">
	import '$lib/internal.css';
	import { ArrowRight, ExternalLink, Play } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import { Separator } from '$lib/components/ui/separator';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Edukasi Spektrum Frekuensi Radio | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Materi edukasi spektrum frekuensi radio berbasis sumber resmi Kementerian Komunikasi dan Digital."
	/>
</svelte:head>

<div class="internal-page">
	<div class="page-width">
		<nav aria-label="Jejak halaman" class="breadcrumb-nav">
			<a href="/">Beranda</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">Edukasi</span>
		</nav>
		<!-- HEADER -->
		<header class="page-header grid gap-6 lg:grid-cols-[5fr_8fr] lg:gap-14">
			<div>
				<p class="eyebrow">Literasi publik</p>
			</div>

			<div class="max-w-[65ch]">
				<h1>Edukasi Spektrum Frekuensi Radio</h1>
				<p class="intro">
					Pahami penggunaan spektrum, gangguan frekuensi, sertifikasi perangkat, dan keselamatan
					komunikasi melalui materi yang merujuk sumber pemerintah resmi.
				</p>
			</div>
		</header>

		<!-- TOPIC NAVIGATION -->
		<nav
			class="topic-rail flex snap-x gap-2 overflow-x-auto border-y border-[#DCE7EE] py-4"
			aria-label="Daftar topik edukasi"
		>
			{#each data.topics as topic, index (topic.slug)}
				<a
					href={`#${topic.slug}`}
					class="inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border border-[#DCE7EE]
						bg-white px-4 text-sm font-semibold text-[#123F69] transition-[background-color,border-color,color] duration-160 ease-[cubic-bezier(.2,0,0,1)]
						hover:border-[#006FB4] hover:text-[#006FB4] focus-visible:outline-2
						focus-visible:outline-offset-2 focus-visible:outline-[#006FB4]
						active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100"
				>
					<span class="text-xs text-[#006FB4]">{String(index + 1).padStart(2, '0')}</span>
					{topic.title}
				</a>
			{/each}
		</nav>

		<!-- TOPICS -->
		{#each data.topics as topic, index (topic.slug)}
			<section
				id={topic.slug}
				class="scroll-mt-28 border-b border-[#DCE7EE] py-10 sm:py-12 lg:py-16"
				aria-labelledby={`title-${topic.slug}`}
			>
				<div class="grid gap-9 lg:grid-cols-[5fr_8fr] lg:gap-14">
					<!-- CONTEXT -->
					<div class="lg:sticky lg:top-28 lg:self-start">
						<p class="eyebrow mb-3">Topik {String(index + 1).padStart(2, '0')}</p>

						<h2 id={`title-${topic.slug}`}>{topic.title}</h2>

						<p class="mt-4 max-w-md leading-relaxed font-medium text-[#174F82]">
							{topic.summary}
						</p>

						<a
							href={topic.source.url}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#006FB4]
								hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006FB4]"
						>
							{topic.source.label}
							<ExternalLink size={14} aria-hidden="true" />
							<span class="sr-only">, buka sumber resmi di tab baru</span>
						</a>
					</div>

					<!-- CONTENT -->
					<div class="max-w-[65ch] min-w-0">
						<div class="editorial-copy text-[#17344A]">
							{#each topic.content as paragraph, pIndex (pIndex)}
								<p>{paragraph}</p>
							{/each}
						</div>

						{#if topic.image}
							<figure class="mt-7 overflow-hidden rounded-[20px] bg-[#E7EFF3]">
								<img
									src={topic.image.source.src}
									alt={topic.image.alt}
									width={topic.image.width ?? 960}
									height={topic.image.height ?? 540}
									loading={index === 0 ? 'eager' : 'lazy'}
									fetchpriority={index === 0 ? 'high' : 'auto'}
									decoding="async"
									class="aspect-[16/9] w-full object-cover"
								/>

								{#if topic.image.alt}
									<figcaption class="px-4 py-3 text-xs text-[#526572]">
										{topic.image.alt}
									</figcaption>
								{/if}
							</figure>
						{/if}

						{#if topic.video}
							<div class="mt-7">
								<p class="eyebrow mb-3">Video terkait</p>

								{#if topic.video.source.type === 'youtube'}
									<a
										href={topic.video.source.url}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={topic.video.ariaLabel}
										class="group relative block aspect-video overflow-hidden rounded-[20px] bg-[#102F46]
											focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006FB4]"
									>
										<img
											src={topic.video.source.thumbnail.source.src}
											alt={topic.video.source.thumbnail.alt}
											width="480"
											height="360"
											loading="lazy"
											decoding="async"
											class="size-full object-cover opacity-80 transition-opacity duration-200 group-hover:opacity-65"
										/>

										<span class="absolute inset-0 grid place-items-center">
											<span
												class="grid size-14 place-items-center rounded-full bg-white text-[#123F69]
													transition-transform duration-200 motion-safe:group-hover:scale-[1.04]"
												aria-hidden="true"
											>
												<Play size={18} fill="currentColor" />
											</span>
										</span>
									</a>
								{:else}
									<!-- svelte-ignore a11y_media_has_caption -->
									<video
										src={topic.video.source.src}
										poster={topic.video.source.poster?.source.src}
										controls
										preload="metadata"
										playsinline
										aria-label={topic.video.ariaLabel}
										class="aspect-video w-full rounded-[20px] bg-[#102F46] object-cover"
									></video>
								{/if}
							</div>
						{/if}

						<Separator class="mt-7 bg-[#DCE7EE]" />

						<div class="mt-5 flex flex-wrap items-center justify-between gap-3">
							<p class="text-xs text-[#526572]">
								Sumber: <span class="font-medium text-[#123F69]">{topic.source.publisher}</span>
							</p>

							<a
								href={topic.source.url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#006FB4] hover:underline"
							>
								Buka sumber resmi
								<ExternalLink size={14} aria-hidden="true" />
							</a>
						</div>
					</div>
				</div>
			</section>
		{/each}

		<!-- NEXT ACTION -->
		<section class="py-10 sm:py-12 lg:py-16" aria-labelledby="education-next-title">
			<div class="grid items-end gap-7 lg:grid-cols-[8fr_5fr] lg:gap-14">
				<div>
					<p class="eyebrow mb-3">Layanan</p>
					<h2 id="education-next-title">Masih membutuhkan penjelasan?</h2>
					<p class="mt-3 max-w-[60ch] text-[#526572]">
						Lihat layanan konsultasi untuk informasi lebih lanjut mengenai penggunaan spektrum dan
						layanan terkait.
					</p>
				</div>

				<div class="lg:text-right">
					<Button class="primary-action group min-h-11" href="/layanan#konsultasi">
						Layanan konsultasi
						<ArrowRight
							size={15}
							class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
							aria-hidden="true"
						/>
					</Button>
				</div>
			</div>
		</section>
	</div>
</div>

<style>
	.topic-rail {
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
	}

	.topic-rail::-webkit-scrollbar {
		display: none;
	}
</style>
