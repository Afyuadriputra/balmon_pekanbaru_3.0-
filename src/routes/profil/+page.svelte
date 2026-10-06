<script lang="ts">
	import '$lib/internal.css';
	import { Button } from '$lib/components/ui/button';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const profile = $derived(data.profile);
</script>

<svelte:head>
	<title>Profil Balmon Pekanbaru | KOMDIGI</title>
	<meta name="description" content="Profil, visi, misi, tugas, fungsi, dan struktur organisasi Balmon Pekanbaru." />
</svelte:head>

<div class="internal-page">
	<div class="page-width">
		<header class="page-header">
			<p class="eyebrow">{profile.eyebrow}</p>
			<h1>{profile.name}</h1>
			<p class="intro">{profile.parentAgency}</p>
			<nav class="section-links" aria-label="Bagian profil">
				<a class="section-link" href="#tentang">Tentang Balmon</a>
				<a class="section-link" href="#visi-misi">Visi & Misi</a>
				<a class="section-link" href="#tugas-fungsi">Tugas & Fungsi</a>
				<a class="section-link" href="#struktur-organisasi">Struktur Organisasi</a>
			</nav>
		</header>
		<section id="tentang" class="editorial-section split" aria-labelledby="tentang-title">
			<div>
				<p class="eyebrow mb-3">01 / Institusi</p>
				<h2 id="tentang-title">Tentang Balmon Pekanbaru</h2>
			</div>
			<div class="measure">
				<p>{profile.about}</p>
				<a class="action-link mt-4" href="/#work-region">Lihat wilayah kerja</a>
			</div>
		</section>
		<section id="visi-misi" class="editorial-section split" aria-labelledby="visi-title">
			<div>
				<p class="eyebrow mb-3">02 / Arah kerja</p>
				<h2 id="visi-title">Visi & Misi</h2>
			</div>
			<div class="measure">
				<h3>Visi</h3>
				<blockquote class="mt-4 border-l-2 border-[#C7942F] pl-5 text-xl leading-relaxed text-[#102F46]">{profile.vision}</blockquote>
				<h3 class="mt-8">Misi</h3>
				<ol class="numbered-list mt-3">
					{#each profile.missions as mission}<li>{mission}</li>{/each}
				</ol>
			</div>
		</section>
		<section id="tugas-fungsi" class="editorial-section split" aria-labelledby="fungsi-title">
			<div>
				<p class="eyebrow mb-3">03 / Mandat</p>
				<h2 id="fungsi-title">Tugas & Fungsi</h2>
			</div>
			<div class="measure">
				<div class="grid gap-6 sm:grid-cols-2">
					{#each profile.functions as item}<div>
							<h3>{item.title}</h3>
							<p class="mt-2">{item.description}</p>
						</div>{/each}
				</div>
				<details class="mt-8">
					<summary>Dasar hukum</summary>
					<div>
						<ul class="list-disc space-y-3 pl-5">
							{#each profile.legalBasis as basis}<li>{basis}</li>{/each}
						</ul>
					</div>
				</details>
			</div>
		</section>
		<section id="struktur-organisasi" class="editorial-section split" aria-labelledby="struktur-title">
			<div>
				<p class="eyebrow mb-3">04 / Organisasi</p>
				<h2 id="struktur-title">{profile.organization.title}</h2>
				<p class="mt-4">{profile.organization.description}</p>
			</div>
			<ol class="measure border-l-2 border-[#DCE7EE] pl-5">
				{#each profile.organization.units as unit, index}
					<li class="border-b border-[#E3EBF0] py-5 first:pt-0" class:ml-4={index > 0}>
						<p class="meta mb-1">{unit.role}</p>
						<h3>{unit.name}</h3>
						<p class="mt-2">{unit.description}</p>
					</li>
				{/each}
			</ol>
		</section>
		<div class="next-action">
			<h2>Kenali layanan Balmon</h2>
			<Button href="/layanan" class="primary-action">Lihat layanan publik</Button>
		</div>
	</div>
</div>
