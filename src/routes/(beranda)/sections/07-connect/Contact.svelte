
<script lang="ts">
  import {
    ArrowRight, ArrowUpRight, AtSign, BookOpen, CircleHelp,
    Clock3, Mail, MapPinned, MessageCircle, Phone, TriangleAlert
  } from '@lucide/svelte';

  import { Button } from '$lib/components/ui/button/index.js';
  import * as Card from '$lib/components/ui/card/index.js';
  import { Separator } from '$lib/components/ui/separator/index.js';
  import { reveal } from '$lib/actions/reveal';
  import type { ConnectData } from '../../data/07-connect';

  // 01. STATE & ICON REGISTRY
  let { data }: { data: ConnectData['contact'] } = $props();
  let mapLoaded = $state(false);

  const icons = {
    'book-open': BookOpen,
    'circle-help': CircleHelp,
    'message-circle': MessageCircle,
    'triangle-alert': TriangleAlert
  } as const;

  // 02. CONTACT CHANNELS — single source of truth
  const channels = $derived([
    {
      id: 'phone', icon: Phone, label: data.phone.label,
      href: data.phone.href, external: false
    },
    {
      id: 'whatsapp', icon: MessageCircle, label: data.whatsapp.label,
      href: data.whatsapp.target.href, external: true
    },
    {
      id: 'email', icon: Mail, label: data.email.label,
      href: data.email.href, external: false
    },
    {
      id: 'instagram', icon: AtSign, label: data.instagram.label,
      href: data.instagram.target.href, external: true
    }
  ]);
</script>

<div use:reveal class="min-w-0 space-y-3 sm:space-y-4">

  <!-- 01. QUICK ACTIONS -->
  <div class="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-4">
    {#each data.actions as action (action.label)}
      {@const Icon = icons[action.icon]}

      <Card.Root
        class="group min-w-0 overflow-hidden rounded-[18px] border-[#E1E9EE] bg-white py-0 shadow-none transition-[border-color,background-color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:bg-[#F7FAFC] active:scale-[0.99] motion-reduce:transition-none">

        <a href={action.target.href}
          target={action.target.type === 'external' ? '_blank' : undefined}
          rel={action.target.type === 'external' ? 'noopener noreferrer' : undefined}
          class="flex min-h-[126px] min-w-0 flex-col justify-between p-4 focus-visible:ring-2 focus-visible:ring-[#1761A0]/25 focus-visible:outline-none focus-visible:ring-inset sm:min-h-[136px]">

          <div class="flex items-start justify-between gap-3">
            <span class={[
              'grid size-9 shrink-0 place-items-center rounded-full',
              action.tone === 'danger'
                ? 'bg-[#9B0010]/8 text-[#9B0010]'
                : 'bg-[#EAF3F8] text-[#1761A0]'
            ]} aria-hidden="true">
              <Icon size={16} strokeWidth={1.7} />
            </span>

            <span class={[
              'grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-160',
              action.tone === 'danger'
                ? 'bg-[#9B0010]/6 text-[#9B0010]'
                : 'bg-[#F2F6F8] text-[#1761A0] group-hover:bg-[#123F69] group-hover:text-white'
            ]} aria-hidden="true">
              <ArrowRight size={12}
                class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </span>
          </div>

          <div class="min-w-0 pt-5">
            <h3 class={[
              'text-xs leading-[1.3] font-semibold tracking-[-.02em] sm:text-[0.8125rem]',
              action.tone === 'danger' ? 'text-[#831522]' : 'text-[#17344A]'
            ]}>
              {action.label}
            </h3>

            <p class="mt-1 line-clamp-2 text-[0.625rem] leading-[1.45] text-[#526977] sm:text-[0.6875rem]">
              {action.description}
            </p>
          </div>
        </a>
      </Card.Root>
    {/each}
  </div>

  <!-- 02. ADDRESS, MAP & CONTACT GRID -->
  <div class="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-[3fr_5fr_3fr] lg:gap-4">

    <!-- Office address -->
    <Card.Root
      class="order-2 min-w-0 rounded-[18px] border-[#E1E9EE] bg-white py-0 shadow-none lg:order-1">
      <Card.Content class="flex h-full min-h-[210px] flex-col p-5">
        <span class="grid size-9 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
          aria-hidden="true">
          <MapPinned size={16} strokeWidth={1.7} />
        </span>

        <p class="mt-5 text-[0.625rem] font-bold tracking-[.12em] text-[#1761A0] uppercase">
          {data.address.eyebrow}
        </p>
        <p class="mt-2 max-w-[250px] text-xs leading-[1.6] text-[#526977]">
          {data.address.text}
        </p>

        <Button href={data.googleMapsTarget.href}
          target="_blank" rel="noopener noreferrer" variant="outline"
          class="group mt-auto min-h-11 w-fit rounded-full border-[#B8C9D4] px-3.5 text-[0.6875rem] font-semibold text-[#123F69] shadow-none hover:bg-[#F3F7F9]">
          {data.address.directions}
          <ArrowRight size={12}
            class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true" />
        </Button>
      </Card.Content>
    </Card.Root>

    <!-- Interactive map: click-to-load -->
    <Card.Root
      class="relative order-1 min-h-[280px] min-w-0 overflow-hidden rounded-[20px] border-[#DCE7EE] bg-[#EAF1F5] py-0 shadow-none sm:col-span-2 lg:order-2 lg:col-span-1 lg:min-h-[300px] lg:rounded-[22px]">

      {#if mapLoaded}
        <iframe src={data.googleMapsEmbedUrl}
          title={data.mapTitle}
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
          class="absolute inset-0 size-full border-0"></iframe>
      {:else}
        <div class="absolute inset-0 grid place-items-center bg-[#EAF1F5] p-6">
          <div class="text-center">
            <span class="mx-auto grid size-14 place-items-center rounded-full bg-white text-[#0874D1] ring-1 ring-[#DCE7EE]"
              aria-hidden="true">
              <MapPinned size={22} strokeWidth={1.7} />
            </span>

            <h3 class="mt-4 text-lg font-semibold tracking-[-.035em] text-[#123F69]">
              Lokasi kantor
            </h3>
            <p class="mt-1 text-[0.6875rem] text-[#526977]">Pekanbaru, Riau</p>

            <Button onclick={() => (mapLoaded = true)}
              class="mt-5 h-11 min-h-11 rounded-full bg-[#123F69] px-4 text-[0.6875rem] font-semibold text-white shadow-none hover:bg-[#0B3154]">
              {data.mapAction}
            </Button>
          </div>
        </div>
      {/if}

      <!-- Map badge -->
      <div class="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-2">
        <MapPinned size={11} class="text-[#1761A0]" aria-hidden="true" />
        <span class="text-[0.625rem] font-semibold text-[#17344A]">{data.mapBadge}</span>
      </div>

      <!-- External map link -->
      <a href={data.googleMapsTarget.href}
        target="_blank" rel="noopener noreferrer"
        class="group absolute right-3 bottom-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#123F69] px-3.5 text-[0.6875rem] font-semibold text-white transition-colors hover:bg-[#0B3154] focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none">
        {data.openMapLabel}
        <ArrowUpRight size={12}
          class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
          aria-hidden="true" />
        <span class="sr-only"> (tab baru)</span>
      </a>
    </Card.Root>

    <!-- Contact channels -->
    <Card.Root
      class="order-3 min-w-0 rounded-[18px] border-[#E1E9EE] bg-white py-0 shadow-none">
      <Card.Content class="flex h-full min-h-[210px] flex-col p-5">
        <p class="text-[0.625rem] font-bold tracking-[.12em] text-[#1761A0] uppercase">
          {data.contactHeading}
        </p>

        <div class="mt-4 space-y-1">
          {#each channels as channel (channel.id)}
            {@const ChannelIcon = channel.icon}
            <a href={channel.href}
              target={channel.external ? '_blank' : undefined}
              rel={channel.external ? 'noopener noreferrer' : undefined}
              class="group flex min-h-11 min-w-0 items-center gap-3 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FB4]">

              <span class="grid size-8 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
                aria-hidden="true">
                <ChannelIcon size={14} />
              </span>

              <span class={[
                'min-w-0 text-xs font-medium leading-relaxed text-[#526977] group-hover:text-[#1761A0]',
                channel.id === 'email' ? 'break-all' : 'break-words'
              ]}>
                {channel.label}
                {#if channel.external}
                  <span class="sr-only"> (tab baru)</span>
                {/if}
              </span>
            </a>
          {/each}
        </div>

        <Separator class="my-4 bg-[#E6EDF1]" />

        <div class="flex items-start gap-3">
          <span class="grid size-8 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
            aria-hidden="true">
            <Clock3 size={14} />
          </span>

          <p class="text-xs leading-[1.5] text-[#526977]">
            {data.hours.days}
            <span class="block">{data.hours.time}</span>
          </p>
        </div>
      </Card.Content>
    </Card.Root>

  </div>
</div>
