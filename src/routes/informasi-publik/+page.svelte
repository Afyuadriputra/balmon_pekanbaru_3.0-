<script lang="ts">
	import '$lib/internal.css';
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { Button } from '$lib/components/ui/button';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const categories = [
		{ id: 'semua', label: 'Semua' },
		{ id: 'regulasi', label: 'Regulasi' },
		{ id: 'sop', label: 'SOP' },
		{ id: 'laporan', label: 'Laporan' }
	];
	const selected = $derived(browser ? (page.url.searchParams.get('kategori') ?? 'semua') : 'semua');
	let query = $state('');
	$effect(() => {
		query = page.url.searchParams.get('q') ?? '';
	});
	const results = $derived(
		data.documents.filter(
			(doc) =>
				(selected === 'semua' || doc.category === selected) &&
				`${doc.title} ${doc.number ?? ''} ${doc.description} ${doc.year}`
					.toLocaleLowerCase('id')
					.includes(query.trim().toLocaleLowerCase('id'))
		)
	);
	function categoryUrl(id: string) {
		const params = new URLSearchParams();
		if (id !== 'semua') params.set('kategori', id);
		if (query.trim()) params.set('q', query.trim());
		return `/informasi-publik${params.size ? '?' + params.toString() : ''}`;
	}
</script>

<svelte:head><title>Informasi Publik | Balmon Pekanbaru</title><meta name="description" content={data.info.description} /></svelte:head>

<div class="internal-page">
	<div class="page-width">
		<header class="page-header">
			<p class="eyebrow">{data.info.eyebrow}</p>
			<h1>{data.info.title}</h1>
			<p class="intro">{data.info.description}</p>
		</header>
		<section class="py-8" aria-labelledby="dokumen-title">
			<h2 id="dokumen-title">Cari dokumen</h2>
			<form action="/informasi-publik" method="GET" role="search" class="mt-5 max-w-[65ch]">
				<label for="document-search" class="meta block mb-2">Judul, nomor, atau tahun dokumen</label>
				<div class="flex flex-wrap gap-3">
					<input
						id="document-search"
						name="q"
						type="search"
						bind:value={query}
						class="search-input min-w-0 flex-1 basis-56"
						placeholder="Cari dokumen…"
					/>
					{#if selected !== 'semua'}<input type="hidden" name="kategori" value={selected} />{/if}
					<Button type="submit" class="primary-action">Cari</Button>
				</div>
			</form>
			<nav class="section-links" aria-label="Kategori dokumen">
				{#each categories as category}<a
						class="section-link"
						href={categoryUrl(category.id)}
						aria-current={selected === category.id ? 'true' : undefined}>{category.label}</a
					>{/each}
			</nav>
			<p class="meta mt-5" role="status">{results.length} dokumen ditemukan</p>
			<div class="mt-3 border-t border-[#DCE7EE]">
				{#each results as doc}
					<article class="flex flex-col gap-3 border-b border-[#DCE7EE] py-5 sm:flex-row sm:justify-between sm:gap-8">
						<div class="measure">
							<p class="meta capitalize">
								{doc.category} · {doc.year}{#if doc.number}
									· {doc.number}{/if}
							</p>
							<h3 class="mt-2">{doc.title}</h3>
							<details class="mt-2 !border-0">
								<summary class="!text-sm !font-normal">Ringkasan dokumen</summary>
								<div><p>{doc.description}</p></div>
							</details>
						</div>
						<div class="shrink-0">
							{#if doc.fileUrl}<a class="action-link" href={doc.fileUrl} target="_blank" rel="noopener noreferrer"
									>Buka dokumen<span class="sr-only"> {doc.title} (tab baru)</span></a
								>{:else}<a class="action-link" href="/informasi-publik/ppid">Minta melalui PPID<span class="sr-only">: {doc.title}</span></a
								>{/if}
						</div>
					</article>
				{:else}<div class="py-8">
						<h3>Dokumen tidak ditemukan</h3>
						<p class="mt-2">Coba kata kunci lain atau tampilkan semua kategori.</p>
						<a class="action-link mt-3" href="/informasi-publik">Reset pencarian</a>
					</div>{/each}
			</div>
		</section>
		<div class="next-action border-t border-[#DCE7EE]">
			<h2>Perlu informasi lainnya?</h2>
			<Button class="primary-action" href="/informasi-publik/ppid">Layanan permohonan informasi PPID</Button>
		</div>
	</div>
</div>
