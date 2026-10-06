<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import type { PageProps } from './$types';
	import { ArrowRight, Download, FileText, Landmark, Search, ShieldCheck } from '@lucide/svelte';

	let { data }: PageProps = $props();
	const info = $derived(data.info);
	const documents = $derived(data.documents);

	let searchQuery = $state('');
	let selectedCategory = $state('semua');

	$effect(() => {
		if (browser) {
			const param = page.url.searchParams.get('kategori');
			selectedCategory = param ?? 'semua';
		}
	});

	const filteredDocuments = $derived(
		documents.filter((doc) => {
			const matchesCategory =
				selectedCategory === 'semua' || doc.category === selectedCategory;
			const matchesSearch =
				searchQuery.trim() === '' ||
				doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				(doc.number && doc.number.toLowerCase().includes(searchQuery.toLowerCase())) ||
				doc.description.toLowerCase().includes(searchQuery.toLowerCase());
			return matchesCategory && matchesSearch;
		})
	);

	const categories = [
		{ id: 'semua', label: 'Semua Dokumen', href: '/informasi-publik' },
		{ id: 'regulasi', label: 'Regulasi', href: '/informasi-publik?kategori=regulasi' },
		{ id: 'sop', label: 'SOP Layanan', href: '/informasi-publik?kategori=sop' },
		{ id: 'laporan', label: 'Laporan Kinerja', href: '/informasi-publik?kategori=laporan' }
	] as const;
</script>

<svelte:head>
	<title>Informasi Publik | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Katalog regulasi telekomunikasi, SOP layanan, laporan kinerja, dan dokumen resmi Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru."
	/>
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<header class="border-b border-[#E3EBF0] pb-8 sm:pb-10">
			<div class="flex items-center gap-2.5">
				<span class="h-4 w-1 rounded-full bg-[#C7942F]" aria-hidden="true"></span>
				<p class="text-[10px] font-bold tracking-[.16em] text-[#174F82] uppercase sm:text-[11px]">
					{info.eyebrow}
				</p>
			</div>

			<h1
				class="mt-3 text-[clamp(1.85rem,4vw,2.85rem)] leading-[1.1] font-semibold tracking-[-.04em] text-[#102F46]"
			>
				{info.title}
			</h1>

			<p class="mt-3 max-w-[760px] text-[13px] leading-[1.7] text-[#526977] sm:text-[14px]">
				{info.description}
			</p>

			<!-- PPID Banner CTA -->
			<div class="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#DCE7EE] bg-white p-5 sm:flex-row sm:items-center">
				<div class="flex items-center gap-3">
					<span class="grid size-9 shrink-0 place-items-center rounded-lg bg-[#EDF4F8] text-[#174F82]">
						<Landmark size={18} strokeWidth={1.8} />
					</span>
					<div>
						<h2 class="text-[13.5px] font-semibold text-[#102F46]">
							Layanan Permohonan Informasi Publik (PPID)
						</h2>
						<p class="text-[12px] text-[#647984]">
							Masyarakat dapat mengajukan permintaan dokumen resmi secara mandiri sesuai UU KIP.
						</p>
					</div>
				</div>
				<a
					href="/informasi-publik/ppid"
					class="inline-flex items-center gap-1.5 rounded-lg bg-[#123F69] px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-[#0B3154]"
				>
					Akses PPID
					<ArrowRight size={13} />
				</a>
			</div>
		</header>

		<!-- Category Filter & Search -->
		<div class="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
			<!-- Tabs -->
			<nav aria-label="Filter kategori dokumen" class="flex flex-wrap gap-1.5">
				{#each categories as cat}
					<a
						href={cat.href}
						class={[
							'rounded-lg px-3.5 py-1.5 text-[11px] font-semibold transition',
							selectedCategory === cat.id
								? 'bg-[#174F82] text-white shadow-xs'
								: 'border border-[#DCE7EE] bg-white text-[#415763] hover:bg-[#F3F7F9]'
						]}
					>
						{cat.label}
					</a>
				{/each}
			</nav>

			<!-- Search -->
			<div class="relative w-full sm:w-[280px]">
				<Search size={15} class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#7A8B95]" />
				<input
					type="text"
					bind:value={searchQuery}
					placeholder="Cari nomor atau judul dokumen..."
					aria-label="Cari dokumen"
					class="w-full rounded-lg border border-[#DCE7EE] bg-white py-1.5 pr-3 pl-9 text-[12px] text-[#102F46] placeholder-[#8A9BA5] outline-none focus:border-[#174F82] focus:ring-2 focus:ring-[#174F82]/15"
				/>
			</div>
		</div>

		<!-- Document List -->
		<div class="mt-6 space-y-3.5">
			{#if filteredDocuments.length === 0}
				<div class="rounded-xl border border-[#DCE7EE] bg-white p-8 text-center">
					<p class="text-[13px] font-medium text-[#647984]">
						Tidak ada dokumen yang sesuai dengan pencarian atau kategori ini.
					</p>
				</div>
			{:else}
				{#each filteredDocuments as doc}
					<article class="flex flex-col justify-between gap-4 rounded-xl border border-[#E3EBF0] bg-white p-5 transition hover:border-[#174F82]/30 sm:flex-row sm:items-center">
						<div class="min-w-0 max-w-[800px]">
							<div class="flex flex-wrap items-center gap-2">
								<span class="rounded bg-[#EDF4F8] px-2 py-0.5 text-[9.5px] font-bold tracking-wider text-[#174F82] uppercase">
									{doc.category}
								</span>
								{#if doc.number}
									<span class="text-[11px] font-medium text-[#7A8B95]">
										{doc.number}
									</span>
								{/if}
								<span class="text-[11px] text-[#A0B0BA]">
									• {doc.year}
								</span>
							</div>

							<h3 class="mt-2 text-[14.5px] font-semibold text-[#102F46]">
								{doc.title}
							</h3>

							<p class="mt-1 text-[12px] leading-[1.6] text-[#647984]">
								{doc.description}
							</p>
						</div>

						<div class="shrink-0 pt-2 sm:pt-0">
							<span
								class="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EE] bg-[#FAFDFE] px-3.5 py-1.5 text-[11px] font-medium text-[#174F82]"
							>
								<FileText size={13} />
								Tersedia di PPID
							</span>
						</div>
					</article>
				{/each}
			{/if}
		</div>
	</div>
</div>
