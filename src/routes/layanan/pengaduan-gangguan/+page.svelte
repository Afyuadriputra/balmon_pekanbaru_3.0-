
<script lang="ts">
  import '$lib/internal.css';
  import { Button } from '$lib/components/ui/button';
  import { ArrowLeft, ArrowRight, ExternalLink } from '@lucide/svelte';
  import type { PageProps } from './$types';

  // 01. DATA — from existing page loader
  let { data }: PageProps = $props();
  const complaint = $derived(data.complaint);
  const contact = $derived(data.contact);
</script>

<svelte:head>
  <title>{complaint.title} | Balmon Pekanbaru</title>
  <meta name="description" content={complaint.description} />
</svelte:head>

<div class="internal-page">
  <div class="page-width">

    <!-- 01. BREADCRUMB -->
    <nav aria-label="Jejak halaman">
      <a class="action-link group inline-flex min-h-11 items-center gap-2" href="/layanan">
        <ArrowLeft size={16}
          class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:-translate-x-0.5 motion-reduce:transform-none"
          aria-hidden="true" />
        Kembali ke Layanan
      </a>
    </nav>

    <!-- 02. INTRO -->
    <header class="page-header mt-5">
      <p class="eyebrow">{complaint.eyebrow}</p>
      <h1>{complaint.title}</h1>
      <p class="intro">{complaint.description}</p>

      <Button href="#kanal" class="primary-action complaint-action group mt-6">
        {complaint.actionLabel}
        <ArrowRight
          class="size-4 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
          aria-hidden="true" />
      </Button>
    </header>

    <!-- 03. REQUIREMENTS -->
    <section class="editorial-section split" aria-labelledby="syarat-title">
      <div>
        <p class="eyebrow mb-3">01 / Persiapan</p>
        <h2 id="syarat-title">Informasi yang harus disiapkan</h2>
      </div>

      <ul class="measure list-disc space-y-4 pl-5">
        {#each complaint.requiredInformation as info (info)}
          <li>{info}</li>
        {/each}
      </ul>
    </section>

    <!-- 04. REPORTING PROCEDURE -->
    <section class="editorial-section split" aria-labelledby="lapor-title">
      <div>
        <p class="eyebrow mb-3">02 / Pelaporan</p>
        <h2 id="lapor-title">Cara melapor & tindak lanjut</h2>
      </div>

      <ol class="measure space-y-5">
        {#each complaint.steps as step (step.title)}
          <li class="border-b border-[#E3EBF0] pb-5">
            <h3>{step.title}</h3>
            <p class="mt-2">{step.detail}</p>
          </li>
        {/each}
      </ol>
    </section>

    <!-- 05. OFFICIAL CHANNELS -->
    <section id="kanal" class="editorial-section split scroll-mt-24"
      aria-labelledby="kanal-title">
      <div>
        <p class="eyebrow mb-3">03 / Kanal resmi</p>
        <h2 id="kanal-title">Sampaikan pengaduan</h2>
        <p class="mt-4">
          Jam pelayanan kantor: {contact.serviceHours.days} · {contact.serviceHours.time}
        </p>
      </div>

      <div class="measure space-y-5">
        <Button href={complaint.channels.onlinePortal} target="_blank"
          rel="noopener noreferrer"
          class="primary-action complaint-action inline-flex items-center gap-2">
          Buka Trouble Ticket Gangguan SFR
          <ExternalLink size={16} aria-hidden="true" />
          <span class="sr-only"> (tab baru)</span>
        </Button>

        <p class="text-sm text-[#526977]">
          Laporan dan status penanganannya dikelola melalui sistem pengaduan resmi yang dituju.
        </p>

        <dl class="divide-y divide-[#DCE7EE]">
          <div class="py-4">
            <dt class="meta">Telepon aduan</dt>
            <dd>
              <a class="action-link inline-flex min-h-11 items-center"
                href={contact.phone.href}>
                {contact.phone.label}
              </a>
            </dd>
          </div>

          <div class="py-4">
            <dt class="meta">WhatsApp pelayanan</dt>
            <dd>
              <a class="action-link inline-flex min-h-11 items-center"
                href={contact.whatsapp.href} target="_blank"
                rel="noopener noreferrer">
                {contact.whatsapp.label}
                <span class="sr-only"> (tab baru)</span>
              </a>
            </dd>
          </div>

          <div class="py-4">
            <dt class="meta">Email aduan</dt>
            <dd>
              <a class="action-link inline-flex min-h-11 items-center break-all"
                href={contact.email.href}>
                {contact.email.label}
              </a>
            </dd>
          </div>

          <div class="py-4">
            <dt class="meta">Loket pelayanan</dt>
            <dd class="mt-2">{complaint.channels.office}</dd>
          </div>
        </dl>

        <a class="action-link group inline-flex min-h-11 items-center gap-2"
          href="/kontak">
          Lokasi & petunjuk arah kantor
          <ArrowRight
            class="size-3.5 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
            aria-hidden="true" />
        </a>
      </div>
    </section>

  </div>
</div>
