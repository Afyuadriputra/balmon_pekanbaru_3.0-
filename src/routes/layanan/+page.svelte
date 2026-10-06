<script lang="ts">
	import '$lib/internal.css';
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
				{#each data.services as service}<a class="section-link" href="#{service.slug}">{service.title}</a>{/each}<a
					class="section-link"
					href="#faq">FAQ</a
				>
			</nav>
		</header>
		<div class="grid gap-x-8 sm:grid-cols-2">
			{#each data.services as service}<article class="border-b border-[#DCE7EE] py-6">
					<h2 class="!text-xl">{service.title}</h2>
					<p class="mt-3">{service.summary}</p>
					<a class="action-link mt-3" href="#{service.slug}">Lihat persyaratan & alur<span class="sr-only"> {service.title}</span></a>
				</article>{/each}
		</div>
		{#each data.services as service}
			<section id={service.slug} class="editorial-section split" aria-labelledby="title-{service.slug}">
				<div>
					<h2 id="title-{service.slug}">{service.title}</h2>
					<p class="mt-4">{service.description}</p>
					{#if service.officialUrl}<Button href={service.officialUrl} target="_blank" rel="noopener noreferrer" class="primary-action mt-5"
							>Buka portal resmi<span class="sr-only"> {service.title} (tab baru)</span></Button
						>{:else}<a class="action-link mt-4" href="/kontak">Hubungi layanan Balmon</a>{/if}
				</div>
				<div class="measure">
					{#if service.requirements?.length}<details>
							<summary>Persyaratan dokumen</summary>
							<div>
								<ul class="list-disc space-y-3 pl-5">
									{#each service.requirements as requirement}<li>{requirement}</li>{/each}
								</ul>
							</div>
						</details>{/if}
					{#if service.steps?.length}<details>
							<summary>Alur pelaksanaan</summary>
							<div>
								<ol class="numbered-list">
									{#each service.steps as step}<li>{step}</li>{/each}
								</ol>
							</div>
						</details>{/if}
				</div>
			</section>
		{/each}
		<section id="faq" class="editorial-section split" aria-labelledby="faq-title">
			<div>
				<p class="eyebrow mb-3">Bantuan layanan</p>
				<h2 id="faq-title">Pertanyaan yang sering diajukan</h2>
			</div>
			<div class="measure">
				{#each data.faq as item}<details>
						<summary>{item.question}</summary>
						<div><p>{item.answer}</p></div>
					</details>{/each}
			</div>
		</section>
		<div class="next-action">
			<h2>Mengalami gangguan frekuensi?</h2>
			<Button href="/layanan/pengaduan-gangguan" class="primary-action complaint-action">Lihat cara mengadu</Button>
		</div>
	</div>
</div>
