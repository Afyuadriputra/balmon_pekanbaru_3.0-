<script lang="ts">
	import '$lib/internal.css';
	import { ArrowRight, ExternalLink } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Layanan Publik | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Layanan pengukuran spektrum, sertifikasi perangkat, konsultasi, perizinan, dan pengaduan gangguan Balmon Pekanbaru."
	/>
</svelte:head>

<div class="internal-page">
	<div class="page-width">
		<header class="page-header">
			<p class="eyebrow">Layanan publik</p>
			<h1>Pengelolaan & Pengawasan Spektrum</h1>
			<nav class="section-links" aria-label="Pilih layanan">
				{#each data.services as service (service.slug)}
					<a class="section-link" href="#{service.slug}">{service.title}</a>
				{/each}
				<a class="section-link" href="#faq">FAQ</a>
			</nav>
		</header>

		<div class="grid gap-x-8 sm:grid-cols-2">
			{#each data.services as service (service.slug)}
				<article class="border-b border-[#DCE7EE] py-6">
					<h2 class="!text-xl">{service.title}</h2>
					<p class="mt-3">{service.summary}</p>
					<a class="action-link group mt-3" href="#{service.slug}">
						Lihat persyaratan & alur
						<ArrowRight
							class="size-3.5 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
							aria-hidden="true"
						/>
						<span class="sr-only"> {service.title}</span>
					</a>
				</article>
			{/each}
		</div>

		{#each data.services as service (service.slug)}
			<section
				id={service.slug}
				class="editorial-section split"
				aria-labelledby="title-{service.slug}"
			>
				<div>
					<h2 id="title-{service.slug}">{service.title}</h2>
					<p class="mt-4">{service.description}</p>
					{#if service.officialUrl}
						<Button
							href={service.officialUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="primary-action mt-5 inline-flex items-center gap-2"
						>
							Buka portal resmi
							<ExternalLink class="size-4" aria-hidden="true" />
							<span class="sr-only"> {service.title} (tab baru)</span>
						</Button>
					{:else}
						<a class="action-link group mt-4" href="/kontak">
							Hubungi layanan Balmon
							<ArrowRight
								class="size-3.5 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
								aria-hidden="true"
							/>
						</a>
					{/if}
				</div>

				<div class="measure">
					{#if service.requirements?.length}
						<details>
							<summary>Persyaratan dokumen</summary>
							<div>
								<ul class="list-disc space-y-3 pl-5">
									{#each service.requirements as requirement (requirement)}
										<li>{requirement}</li>
									{/each}
								</ul>
							</div>
						</details>
					{/if}

					{#if service.steps?.length}
						<details>
							<summary>Alur pelaksanaan</summary>
							<div>
								<ol class="numbered-list">
									{#each service.steps as step (step)}
										<li>{step}</li>
									{/each}
								</ol>
							</div>
						</details>
					{/if}
				</div>
			</section>
		{/each}

		<section id="faq" class="editorial-section split" aria-labelledby="faq-title">
			<div>
				<p class="eyebrow mb-3">Bantuan layanan</p>
				<h2 id="faq-title">Pertanyaan yang sering diajukan</h2>
			</div>
			<div class="measure">
				{#each data.faq as item (item.question)}
					<details>
						<summary>{item.question}</summary>
						<div><p>{item.answer}</p></div>
					</details>
				{/each}
			</div>
		</section>

		<div class="next-action">
			<h2>Mengalami gangguan frekuensi?</h2>
			<Button href="/layanan/pengaduan-gangguan" class="primary-action complaint-action group">
				Lihat cara mengadu
				<ArrowRight
					class="size-4 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
					aria-hidden="true"
				/>
			</Button>
		</div>
	</div>
</div>
