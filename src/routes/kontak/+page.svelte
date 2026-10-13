
<script lang="ts">
  import '$lib/internal.css';
  import { ArrowRight, ExternalLink } from '@lucide/svelte';
  import { Button } from '$lib/components/ui/button';
  import type { PageProps } from './$types';

  // 01. CONTACT & MAP STATE
  let { data }: PageProps = $props();
  const contact = $derived(data.contact);

  const directionsUrl = $derived(
    `https://www.google.com/maps/dir/?api=1&destination=${contact.map.latitude},${contact.map.longitude}`
  );

  let showMap = $state(false);
</script>

<svelte:head>
  <title>Kontak & Lokasi | Balmon Pekanbaru</title>
  <meta name="description"
    content="Alamat, peta lokasi, telepon, WhatsApp pelayanan, email, dan jam layanan Balmon Pekanbaru." />
</svelte:head>

<div class="internal-page">
  <div class="page-width">

    <!-- 01. HEADER -->
    <header class="page-header">
      <p class="eyebrow">Hubungi kami</p>
      <h1>Kontak & Lokasi Kantor</h1>
      <p class="intro">{contact.officeName}</p>
    </header>

    <!-- 02. OFFICE LOCATION -->
    <section class="editorial-section split" aria-labelledby="lokasi-title">
      <div>
        <h2 id="lokasi-title">Alamat kantor</h2>
        <address class="mt-4 not-italic">
          {contact.address.text} {contact.address.postalCode}
        </address>
        <p class="mt-3">{contact.address.directions}</p>

        <Button href={directionsUrl} target="_blank" rel="noopener noreferrer"
          class="primary-action mt-5 inline-flex min-h-11 items-center gap-2">
          Buka petunjuk arah
          <ExternalLink class="size-4" aria-hidden="true" />
          <span class="sr-only"> di Google Maps (tab baru)</span>
        </Button>
      </div>

      <div class="min-w-0">
        <h3 class="mb-4">{contact.map.title}</h3>

        <div class="aspect-[4/3] overflow-hidden rounded-lg border border-[#DCE7EE] bg-[#EDF4F8]">
          {#if showMap}
            <iframe src={contact.map.googleMapsEmbedUrl}
              title={contact.map.title}
              class="size-full border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"></iframe>
          {:else}
            <div class="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
              <p>Peta interaktif Google Maps</p>
              <Button class="primary-action min-h-11"
                onclick={() => (showMap = true)}>
                Tampilkan peta
              </Button>
              <p class="meta">Memuat peta dari Google setelah ditekan.</p>
            </div>
          {/if}
        </div>
      </div>
    </section>

    <!-- 03. CONTACT CHANNELS -->
    <section class="editorial-section split" aria-labelledby="hubungi-title">
      <div>
        <h2 id="hubungi-title">Telepon, WhatsApp & email</h2>
        <p class="mt-4">{contact.parentAgency}</p>
      </div>

      <dl class="measure divide-y divide-[#DCE7EE]">
        <div class="pb-5">
          <dt class="meta">Telepon kantor</dt>
          <dd>
            <a class="action-link inline-flex min-h-11 items-center !text-lg"
              href={contact.phone.href}>
              {contact.phone.label}
            </a>
          </dd>
        </div>

        <div class="py-5">
          <dt class="meta">WhatsApp pelayanan</dt>
          <dd>
            <a class="action-link inline-flex min-h-11 items-center !text-base"
              href={contact.whatsapp.href} target="_blank"
              rel="noopener noreferrer">
              {contact.whatsapp.label}
              <span class="sr-only"> (tab baru)</span>
            </a>
          </dd>
        </div>

        <div class="py-5">
          <dt class="meta">Email resmi</dt>
          <dd>
            <a class="action-link inline-flex min-h-11 max-w-full items-center break-all !text-base"
              href={contact.email.href}>
              {contact.email.label}
            </a>
          </dd>
        </div>
      </dl>
    </section>

    <!-- 04. SERVICE HOURS -->
    <section class="editorial-section split" aria-labelledby="jam-title">
      <div><h2 id="jam-title">Jam layanan</h2></div>
      <div class="measure">
        <p class="font-semibold text-[#102F46]">{contact.serviceHours.days}</p>
        <p>{contact.serviceHours.time}</p>
        <p class="mt-4">{contact.serviceHours.note}</p>
      </div>
    </section>

    <!-- 05. COMPLAINT CTA -->
    <div class="next-action">
      <h2>Gangguan frekuensi radio?</h2>
      <Button class="primary-action complaint-action group"
        href="/layanan/pengaduan-gangguan">
        Lihat kanal pengaduan
        <ArrowRight
          class="size-4 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
          aria-hidden="true" />
      </Button>
    </div>

  </div>
</div>
