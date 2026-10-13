
<script lang="ts">
  import '$lib/internal.css';
  import { browser } from '$app/environment';
  import { page } from '$app/state';
  import { Button } from '$lib/components/ui/button';
  import { ArrowRight, ExternalLink, FileSearch, Search } from '@lucide/svelte';
  import type { PageProps } from './$types';

  // 01. CATEGORY — URL is the source of truth
  let { data }: PageProps = $props();

  const categories = [
    { id: 'semua', label: 'Semua' },
    { id: 'regulasi', label: 'Regulasi' },
    { id: 'layanan', label: 'Standar Layanan' },
    { id: 'laporan', label: 'Laporan' }
  ] as const;

  type CategoryId = (typeof categories)[number]['id'];

  const isCategory = (value: string | null): value is CategoryId =>
    categories.some((item) => item.id === value);

  const selected = $derived.by(() => {
    if (!browser) return 'semua';
    const category = page.url.searchParams.get('kategori');
    return isCategory(category) ? category : 'semua';
  });

  // 02. SEARCH — SSR-safe and reactive
  let query = $state('');

  $effect(() => {
    if (browser) {
      query = page.url.searchParams.get('q') ?? '';
    }
  });

  const normalizedQuery = $derived(query.trim().toLocaleLowerCase('id-ID'));

  const results = $derived(data.documents.filter((doc) => {
    const matchesCategory = selected === 'semua' || doc.category === selected;
    const searchable = [
      doc.title, doc.number ?? '', doc.description, doc.year, doc.source.label
    ].join(' ').toLocaleLowerCase('id-ID');

    return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
  }));

  // 03. NAVIGATION & CONTENT LABELS
  function categoryUrl(id: CategoryId): string {
    const params = new URLSearchParams();
    if (id !== 'semua') params.set('kategori', id);
    if (query.trim()) params.set('q', query.trim());

    return `/informasi-publik${params.size ? `?${params}` : ''}`;
  }

  function documentLabel(id: string, category: string): string {
    if (id === 'layanan-sosialisasi-2026') return 'Materi Sosialisasi';
    if (id === 'lap-survei-kepuasan-upt-pekanbaru') return 'Survei Kepuasan';
    return category === 'layanan' ? 'Standar Layanan' : category;
  }

  function documentAction(id: string): string {
    if (id === 'layanan-sosialisasi-2026') return 'Buka materi sosialisasi';
    if (id === 'lap-survei-kepuasan-upt-pekanbaru') return 'Lihat hasil survei';
    return 'Sumber resmi';
  }
</script>

<svelte:head>
  <title>Informasi Publik | Balmon Pekanbaru</title>
  <meta name="description" content={data.info.description} />
</svelte:head>

<div class="internal-page">
  <div class="page-width">
    <header class="page-header grid gap-6 lg:grid-cols-[5fr_8fr] lg:gap-14">
      <div><p class="eyebrow">{data.info.eyebrow}</p></div>
      <div class="max-w-[65ch]">
        <h1>{data.info.title}</h1>
        <p class="intro">{data.info.description}</p>
      </div>
    </header>

    <section class="border-t border-[#DCE7EE] py-10 sm:py-12 lg:py-16"
      aria-labelledby="dokumen-title">
      <div class="grid gap-10 lg:grid-cols-[5fr_8fr] lg:gap-14">

        <div class="lg:sticky lg:top-28 lg:self-start">
          <p class="eyebrow mb-3">Dokumen Publik</p>
          <h2 id="dokumen-title">Temukan informasi yang Anda butuhkan</h2>
          <p class="mt-3 max-w-md text-[#687D8A]">
            Cari dokumen berdasarkan judul, nomor peraturan, kata kunci, atau tahun terbit.
          </p>

          <!-- Search -->
          <form action="/informasi-publik" method="GET" role="search" class="mt-7">
            <label for="document-search" class="meta mb-2 block">Cari dokumen</label>
            <div class="relative">
              <Search size={18} aria-hidden="true"
                class="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-[#687D8A]" />
              <input id="document-search" name="q" type="search"
                bind:value={query}
                class="search-input min-h-12 w-full !pr-4 !pl-12"
                placeholder="Contoh: frekuensi, 2026, PP 46…"
                autocomplete="off" />
            </div>

            {#if selected !== 'semua'}
              <input type="hidden" name="kategori" value={selected} />
            {/if}

            <Button type="submit" class="primary-action mt-3 min-h-11 w-full sm:w-auto">
              Cari dokumen
            </Button>
          </form>

          <!-- Category navigation -->
          <nav class="mt-8" aria-label="Kategori dokumen">
            <p class="meta mb-3">Kategori</p>
            <div class="flex flex-wrap gap-2">
              {#each categories as category (category.id)}
                <a href={categoryUrl(category.id)}
                  aria-current={selected === category.id ? 'page' : undefined}
                  class={[
                    'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-[background-color,border-color,color] duration-160 ease-[cubic-bezier(.2,0,0,1)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100',
                    selected === category.id
                      ? 'border-[#006FB4] bg-[#006FB4] text-white'
                      : 'border-[#DCE7EE] bg-white text-[#123F69] hover:border-[#006FB4] hover:text-[#006FB4]'
                  ]}>
                  {category.label}
                </a>
              {/each}
            </div>
          </nav>
        </div>

        <!-- Document results -->
        <div class="min-w-0">
          <div class="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE7EE] pb-4">
            <div>
              <p class="eyebrow mb-2">Hasil</p>
              <p class="text-lg font-semibold text-[#102F46]" role="status" aria-live="polite">
                {results.length} dokumen ditemukan
              </p>
            </div>

            {#if selected !== 'semua' || query}
              <a href="/informasi-publik"
                class="inline-flex min-h-11 items-center text-sm font-semibold text-[#006FB4] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006FB4]">
                Reset pencarian
              </a>
            {/if}
          </div>

          {#if results.length}
            <div>
              {#each results as doc (doc.id)}
                <article class="border-b border-[#DCE7EE] py-7 sm:py-8">
                  <div class="grid gap-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                    <div class="min-w-0">
                      <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold tracking-[0.08em] text-[#687D8A] uppercase">
                        <span>{documentLabel(doc.id, doc.category)}</span>
                        {#if doc.year !== '—'}
                          <span aria-hidden="true">·</span>
                          <span>{doc.year}</span>
                        {/if}
                        {#if doc.number}
                          <span aria-hidden="true">·</span>
                          <span>{doc.number}</span>
                        {/if}
                      </div>

                      <h3 class="mt-3 max-w-[48rem] text-pretty">{doc.title}</h3>

                      <details class="group mt-3 max-w-[65ch]">
                        <summary class="inline-flex min-h-11 cursor-pointer items-center font-medium text-[#1761A0] marker:content-none">
                          <span class="group-open:hidden">Lihat ringkasan</span>
                          <span class="hidden group-open:inline">Tutup ringkasan</span>
                        </summary>
                        <p class="pb-2 text-[#687D8A]">{doc.description}</p>
                      </details>

                      <p class="mt-4 text-xs text-[#687D8A]">
                        Sumber:
                        <span class="font-medium text-[#123F69]">{doc.source.publisher}</span>
                      </p>
                    </div>

                    <div class="flex min-w-0 shrink-0 items-start">
                      <a href={doc.source.url} target="_blank" rel="noopener noreferrer"
                        class="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#006FB4] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006FB4]">
                        {documentAction(doc.id)}
                        <ExternalLink size={16} aria-hidden="true" />
                        <span class="sr-only">: {doc.title}, buka di tab baru</span>
                      </a>
                    </div>
                  </div>

                  {#if doc.fileUrl}
                    <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer"
                      class="action-link mt-3">
                      Buka dokumen
                      <span class="sr-only"> {doc.title} di tab baru</span>
                    </a>
                  {/if}
                </article>
              {/each}
            </div>
          {:else}
            <div class="flex min-h-72 flex-col items-start justify-center border-b border-[#DCE7EE] py-12">
              <FileSearch size={30} strokeWidth={1.5} aria-hidden="true"
                class="text-[#687D8A]" />
              <h3 class="mt-5">Dokumen tidak ditemukan</h3>
              <p class="mt-2 max-w-md text-[#687D8A]">
                Coba gunakan kata kunci yang lebih umum atau tampilkan kembali seluruh kategori.
              </p>
              <a class="action-link mt-5" href="/informasi-publik">Tampilkan semua dokumen</a>
            </div>
          {/if}
        </div>
      </div>
    </section>

    <!-- PPID CTA -->
    <section class="border-t border-[#DCE7EE] py-10 sm:py-12"
      aria-labelledby="ppid-cta-title">
      <div class="grid items-end gap-6 lg:grid-cols-[8fr_5fr] lg:gap-14">
        <div>
          <p class="eyebrow mb-3">Permohonan Informasi</p>
          <h2 id="ppid-cta-title">Informasi yang Anda cari belum tersedia?</h2>
          <p class="mt-3 max-w-[60ch] text-[#687D8A]">
            Gunakan layanan PPID untuk mengakses mekanisme resmi permintaan informasi publik.
          </p>
        </div>

        <div class="lg:text-right">
          <Button class="primary-action group min-h-11" href="/informasi-publik/ppid">
            Lihat layanan PPID
            <ArrowRight
              class="size-4 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  </div>
</div>
