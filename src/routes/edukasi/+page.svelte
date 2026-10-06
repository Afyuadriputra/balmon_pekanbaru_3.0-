<script lang="ts">
	import '$lib/internal.css';
	import { Button } from '$lib/components/ui/button';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head
	><title>Edukasi Spektrum Frekuensi Radio | Balmon Pekanbaru</title><meta
		name="description"
		content="Materi edukasi tentang spektrum frekuensi radio, gangguan, keselamatan komunikasi, dan sertifikasi perangkat."
	/></svelte:head
>

<div class="internal-page">
	<div class="page-width">
		<header class="page-header">
			<p class="eyebrow">Literasi publik</p>
			<h1>Edukasi Spektrum Frekuensi Radio</h1>
			<p class="intro">
				Mengenal fungsi gelombang elektromagnetik, menjaga keselamatan bersama, dan memahami regulasi perizinan perangkat telekomunikasi
				nirkabel.
			</p>
			<nav class="section-links" aria-label="Topik edukasi">
				{#each data.topics as topic, index}<a class="section-link" href="#{topic.slug}"
						>{String(index + 1).padStart(2, '0')} · {topic.title}</a
					>{/each}
			</nav>
		</header>
		{#each data.topics as topic, index}<section id={topic.slug} class="editorial-section split" aria-labelledby="title-{topic.slug}">
				<div>
					<p class="eyebrow mb-3">Topik {String(index + 1).padStart(2, '0')}</p>
					<h2 id="title-{topic.slug}">{topic.title}</h2>
					<p class="mt-4 font-medium text-[#174F82]">{topic.summary}</p>
				</div>
				<div class="measure space-y-5">
					{#each topic.content as paragraph}<p>{paragraph}</p>{/each}
				</div>
			</section>{/each}
		<div class="next-action">
			<h2>Butuh penjelasan lebih lanjut?</h2>
			<Button class="primary-action" href="/layanan#konsultasi">Lihat layanan konsultasi</Button>
		</div>
	</div>
</div>
