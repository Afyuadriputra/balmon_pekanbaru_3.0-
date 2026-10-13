
<script lang="ts">
  import '$lib/internal.css';
  import { ArrowRight, ExternalLink } from '@lucide/svelte';
  import { Button } from '$lib/components/ui/button';
  import {
    getOfficialServiceLinks,
    type OfficialServiceCategory
  } from '$lib/content/services';
  import type { PageProps } from './$types';

  // 01. DATA
  let { data }: PageProps = $props();
  const officialPortals = $derived(data.officialPortals ?? getOfficialServiceLinks());

  const portalGroups: readonly {
    id: OfficialServiceCategory; title: string;
  }[] = [
    { id: 'panduan', title: 'Panduan Pelayanan' },
    { id: 'perizinan', title: 'Perizinan Radio & Telekomunikasi' },
    { id: 'pembayaran', title: 'Pembayaran ISR' },
    { id: 'pengaduan', title: 'Pengaduan Gangguan' },
    { id: 'nelayan', title: 'Layanan Radio Nelayan' }
  ];

  // 02. CLEAR ACTION LABELS
  function detailLabel(service: {
    requirements?: readonly string[];
    steps?: readonly string[];
  }): string {
    if (service.requirements?.length && service.steps?.length) return 'Lihat persyaratan & alur';
    if (service.steps?.length) return 'Lihat alur layanan';
    if (service.requirements?.length) return 'Lihat persyaratan';
    return 'Lihat informasi layanan';
  }
</script>

<svelte:head>
  <title>Layanan Publik | Balmon Pekanbaru</title>
  <meta name="description"
    content="Katalog layanan, panduan, portal perizinan ISR, pembayaran, layanan radio nelayan, dan pengaduan gangguan Balmon Pekanbaru." />
</svelte:head>

<div class="internal-page">
  <div class="page-width">

    <!-- 01. HEADER & SECTION NAVIGATION -->
    <header class="page-header">
      <p class="eyebrow">Layanan publik</p>
      <h1>Pengelolaan & Pengawasan Spektrum</h1>

      <nav class="section-links" aria-label="Pilih layanan">
        {#each data.services as service (service.slug)}
          <a class="section-link" href="#{service.slug}">{service.title}</a>
        {/each}
        <a class="section-link" href="#portal-resmi">Portal layanan</a>
        <a class="section-link" href="#faq">FAQ</a>
      </nav>
    </header>

    <!-- 02. SERVICE OVERVIEW -->
    <div class="grid gap-x-8 sm:grid-cols-2">
      {#each data.services as service (service.slug)}
        <article class="border-b border-[#DCE7EE] py-6">
          <h2 class="!text-xl">{service.title}</h2>
          <p class="mt-3">{service.summary}</p>

          <a class="action-link group mt-3 inline-flex min-h-11 items-center gap-2"
            href="#{service.slug}">
            {detailLabel(service)}
            <ArrowRight
              class="size-3.5 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true" />
            <span class="sr-only"> {service.title}</span>
          </a>
        </article>
      {/each}
    </div>

    <!-- 03. SERVICE DETAILS -->
    {#each data.services as service (service.slug)}
      <section id={service.slug}
        class="editorial-section split scroll-mt-24"
        aria-labelledby={`title-${service.slug}`}>
        <div>
          <h2 id={`title-${service.slug}`}>{service.title}</h2>
          <p class="mt-4">{service.description}</p>

          {#if service.officialUrl}
            <Button href={service.officialUrl}
              target="_blank" rel="noopener noreferrer"
              class="primary-action mt-5 inline-flex items-center gap-2">
              {service.slug === 'konsultasi' ? 'Hubungi via WhatsApp' : 'Buka tautan layanan'}
              <ExternalLink class="size-4" aria-hidden="true" />
              <span class="sr-only"> {service.title} (tab baru)</span>
            </Button>
          {:else}
            <a class="action-link group mt-4 inline-flex min-h-11 items-center gap-2"
              href="/kontak">
              Hubungi layanan Balmon
              <ArrowRight
                class="size-3.5 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true" />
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

    <!-- 04. OFFICIAL SERVICE PORTALS -->
    <section id="portal-resmi" class="editorial-section split scroll-mt-24"
      aria-labelledby="portal-title">
      <div>
        <p class="eyebrow mb-3">Direktori layanan</p>
        <h2 id="portal-title">Portal pelayanan resmi</h2>
        <p class="mt-4 max-w-[60ch]">
          Pilih portal sesuai kebutuhan. Tautan mengarah ke sistem yang tercantum dalam daftar Sarpel Balmon Pekanbaru.
        </p>
      </div>

      <div class="measure min-w-0 space-y-7">
        {#each portalGroups as group (group.id)}
          {@const portals = officialPortals.filter((portal) => portal.category === group.id)}

          {#if portals.length}
            <div>
              <h3 class="mb-3 text-base font-semibold text-[#102F46]">{group.title}</h3>
              <ul class="divide-y divide-[#DCE7EE] border-y border-[#DCE7EE]">
                {#each portals as portal (portal.id)}
                  <li>
                    <a href={portal.url} target="_blank" rel="noopener noreferrer"
                      class="group flex min-h-12 items-center justify-between gap-4 py-3 text-sm font-medium text-[#123F69] transition-colors hover:text-[#006FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FB4]">
                      <span>{portal.title}</span>
                      <ExternalLink class="size-4 shrink-0" aria-hidden="true" />
                      <span class="sr-only"> (buka di tab baru)</span>
                    </a>
                  </li>
                {/each}
              </ul>
            </div>
          {/if}
        {/each}
      </div>
    </section>

    <!-- 05. FAQ -->
    <section id="faq" class="editorial-section split scroll-mt-24"
      aria-labelledby="faq-title">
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

    <!-- 06. COMPLAINT CTA -->
    <div class="next-action">
      <h2>Mengalami gangguan frekuensi?</h2>
      <Button href="/layanan/pengaduan-gangguan"
        class="primary-action complaint-action group">
        Lihat cara mengadu
        <ArrowRight
          class="size-4 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
          aria-hidden="true" />
      </Button>
    </div>

  </div>
</div>
