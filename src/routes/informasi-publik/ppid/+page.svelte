<script lang="ts">
	import '$lib/internal.css';
	import { Button } from '$lib/components/ui/button';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const ppid = $derived(data.ppid);
</script>

<svelte:head><title>{ppid.title} | Keterbukaan Informasi Publik</title><meta name="description" content={ppid.description} /></svelte:head>

<div class="internal-page">
	<div class="page-width">
		<nav aria-label="Jejak halaman"><a href="/informasi-publik" class="action-link">Kembali ke informasi publik</a></nav>
		<header class="page-header mt-5">
			<p class="eyebrow">{ppid.eyebrow}</p>
			<h1>{ppid.title}</h1>
			<p class="intro">{ppid.description}</p>
			<a href="#desk" class="action-link mt-4">Hubungi desk PPID</a>
		</header>
		<section class="editorial-section split" aria-labelledby="prosedur-title">
			<div>
				<p class="eyebrow mb-3">01 / Permohonan</p>
				<h2 id="prosedur-title">Prosedur & persyaratan</h2>
				<p class="meta mt-5">Dasar hukum</p>
				<p class="mt-2">{ppid.legalBasis}</p>
			</div>
			<ol class="measure space-y-5">
				{#each ppid.procedures as procedure}<li class="border-b border-[#DCE7EE] pb-5">
						<h3>{procedure.step}</h3>
						<p class="mt-2">{procedure.detail}</p>
					</li>{/each}
			</ol>
		</section>
		<section class="editorial-section split" aria-labelledby="hak-title">
			<div>
				<p class="eyebrow mb-3">02 / Pemohon</p>
				<h2 id="hak-title">Hak atas informasi</h2>
			</div>
			<ul class="measure list-disc space-y-4 pl-5">
				{#each ppid.rights as right}<li>{right}</li>{/each}
			</ul>
		</section>
		<section id="desk" class="editorial-section split" aria-labelledby="desk-title">
			<div>
				<p class="eyebrow mb-3">03 / Layanan informasi</p>
				<h2 id="desk-title">Desk PPID</h2>
				<p class="mt-4">{ppid.contact.officer}</p>
			</div>
			<div class="measure">
				<Button href={'mailto:' + ppid.contact.email} class="primary-action">Hubungi PPID melalui email</Button>
				<dl class="mt-5 divide-y divide-[#DCE7EE]">
					<div class="py-4">
						<dt class="meta">Email</dt>
						<dd><a class="action-link" href={'mailto:' + ppid.contact.email}>{ppid.contact.email}</a></dd>
					</div>
					<div class="py-4">
						<dt class="meta">Telepon</dt>
						<dd><a class="action-link" href={'tel:' + ppid.contact.phone.replace(/[^\d+]/g, '')}>{ppid.contact.phone}</a></dd>
					</div>
					<div class="py-4">
						<dt class="meta">Lokasi pelayanan</dt>
						<dd class="mt-2">{ppid.contact.deskLocation}</dd>
					</div>
				</dl>
				<a class="action-link" href="/kontak">Lihat lokasi & jam layanan</a>
			</div>
		</section>
	</div>
</div>
