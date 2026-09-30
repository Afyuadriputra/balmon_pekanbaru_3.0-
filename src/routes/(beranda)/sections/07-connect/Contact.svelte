<script lang="ts">
  import {
    ArrowRight,
    ArrowUpRight,
    AtSign,
    BookOpen,
    CircleHelp,
    Clock3,
    Mail,
    MapPinned,
    MessageCircle,
    Phone,
    TriangleAlert,
  } from "@lucide/svelte";
  import type { ConnectData } from "../../data/07-connect";
  import { reveal } from "$lib/actions/reveal";

  let { data }: { data: ConnectData["contact"] } = $props();

  let mapLoaded = $state(false);

  const icons = {
    "book-open": BookOpen,
    "circle-help": CircleHelp,
    "message-circle": MessageCircle,
    "triangle-alert": TriangleAlert,
  } as const;
</script>

<div use:reveal class="grid gap-2.5 sm:gap-3">
  <!-- =====================================================
		TOP ACTION ROW
	===================================================== -->

  <div class="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
    {#each data.actions as action}
      {@const Icon = icons[action.icon]}

      <a
        href={action.target.href}
        target={action.target.type === "external" ? "_blank" : undefined}
        rel={action.target.type === "external"
          ? "noopener noreferrer"
          : undefined}
        download={action.target.type === "file" && action.target.download
          ? true
          : undefined}
        class={[
          "group relative flex min-h-[76px] items-start justify-between overflow-hidden rounded-[12px] p-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1761A0]/30 focus-visible:ring-offset-2 sm:min-h-[86px] sm:p-3.5",
          action.tone === "blue" &&
            "bg-white border border-[#E1EAF0] shadow-[0_4px_16px_rgba(16,47,70,.035)] hover:-translate-y-0.5 hover:border-[#C8DCE8] hover:shadow-[0_7px_22px_rgba(16,47,70,.07)]",
          action.tone === "danger" &&
            "bg-white border border-[#E1EAF0] shadow-[0_4px_16px_rgba(16,47,70,.035)] hover:-translate-y-0.5 hover:border-[#E4C7CB] hover:shadow-[0_7px_22px_rgba(155,0,16,.07)]",
        ]}
      >
        <div class="min-w-0">
          <!-- Icon -->
          <span
            class={[
              "grid size-7 place-items-center rounded-full text-white sm:size-8",
              action.tone === "blue" && "bg-[#0874D1]",
              action.tone === "danger" && "bg-[#D72A38]",
            ]}
          >
            <Icon size={14} strokeWidth={1.8} />
          </span>

          <div class="mt-2">
            <h3
              class="text-[9px] leading-tight font-bold text-[#173B53] sm:text-[10px]"
            >
              {action.label}
            </h3>

            <p
              class="mt-0.5 max-w-[130px] text-[7px] leading-[1.35] text-[#526775] sm:text-[8px]"
            >
              {action.description}
            </p>
          </div>
        </div>

        <!-- Arrow -->
        <span
          class="grid size-6 shrink-0 place-items-center rounded-full bg-[#F2F6F9] text-[#1761A0] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          <ArrowUpRight size={11} strokeWidth={1.8} />
        </span>
      </a>
    {/each}
  </div>

  <!-- =====================================================
		BOTTOM CONTACT / MAP ROW
	===================================================== -->

  <div class="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:gap-2.5">
    <!-- ADDRESS -->
    <div
      class="rounded-[12px] border border-[#E1EAF0] bg-white p-3 shadow-[0_4px_16px_rgba(16,47,70,.035)] sm:p-3.5"
    >
      <div class="flex items-start justify-between">
        <div
          class="grid size-7 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
        >
          <MapPinned size={13} strokeWidth={1.8} />
        </div>

        <a
          href={data.googleMapsTarget.href}
          target={data.googleMapsTarget.type === "external"
            ? "_blank"
            : undefined}
          rel={data.googleMapsTarget.type === "external"
            ? "noopener noreferrer"
            : undefined}
          download={data.googleMapsTarget.type === "file" &&
          data.googleMapsTarget.download
            ? true
            : undefined}
          aria-label={data.address.ariaLabel}
          class="grid size-6 place-items-center rounded-full bg-[#F3F7FA] text-[#1761A0]"
        >
          <ArrowUpRight size={11} strokeWidth={1.8} />
        </a>
      </div>

      <p
        class="mt-3 text-[8px] font-bold tracking-[0.08em] text-[#173B53] uppercase"
      >
        {data.address.eyebrow}
      </p>

      <p class="mt-1 text-[8px] leading-[1.5] text-[#526775] sm:text-[9px]">
        {data.address.text}
      </p>

      <a
        href={data.googleMapsTarget.href}
        target={data.googleMapsTarget.type === "external"
          ? "_blank"
          : undefined}
        rel={data.googleMapsTarget.type === "external"
          ? "noopener noreferrer"
          : undefined}
        download={data.googleMapsTarget.type === "file" &&
        data.googleMapsTarget.download
          ? true
          : undefined}
        class="mt-3 inline-flex min-h-7 items-center gap-1.5 rounded-md border border-[#BFD5E2] px-2.5 text-[8px] font-semibold text-[#1761A0] transition hover:bg-[#1761A0] hover:text-white"
      >
        <span>{data.address.directions}</span>
        <ArrowRight size={10} strokeWidth={1.8} />
      </a>
    </div>

    <!-- GOOGLE MAPS — SPAN 2 -->
    <div
      class="relative col-span-1 min-h-[190px] overflow-hidden rounded-[12px] border border-[#DDE8EE] bg-[#EAF1F5] shadow-[0_4px_16px_rgba(16,47,70,.035)] sm:col-span-2 sm:min-h-[190px]"
    >
      {#if mapLoaded}
        <iframe
          src={data.googleMapsEmbedUrl}
          title={data.mapTitle}
          class="absolute inset-0 size-full border-0"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      {:else}
        <button
          type="button"
          onclick={() => (mapLoaded = true)}
          class="absolute inset-0 flex min-h-[190px] w-full flex-col items-center justify-center gap-2 bg-[#EAF1F5] text-sm font-semibold text-[#174F82] transition-colors hover:bg-[#E1EDF3] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0874D1]"
        >
          <MapPinned size={22} strokeWidth={1.8} aria-hidden="true" />
          <span>{data.mapAction}</span>
        </button>
      {/if}

      <!-- Map badge -->
      <div
        class="pointer-events-none absolute top-2.5 left-2.5 rounded-md bg-white/95 px-2.5 py-1.5 shadow-[0_3px_12px_rgba(0,0,0,.12)] backdrop-blur-sm"
      >
        <div class="flex items-center gap-1.5">
          <MapPinned size={10} strokeWidth={1.9} class="text-[#1761A0]" />

          <span class="text-[8px] font-bold text-[#173B53]">
            {data.mapBadge}
          </span>
        </div>
      </div>

      <!-- Google Maps CTA -->
      <a
        href={data.googleMapsTarget.href}
        target={data.googleMapsTarget.type === "external"
          ? "_blank"
          : undefined}
        rel={data.googleMapsTarget.type === "external"
          ? "noopener noreferrer"
          : undefined}
        download={data.googleMapsTarget.type === "file" &&
        data.googleMapsTarget.download
          ? true
          : undefined}
        class="absolute right-2.5 bottom-2.5 inline-flex min-h-7 items-center gap-1.5 rounded-md bg-[#174F82] px-2.5 text-[8px] font-semibold text-white shadow-md transition hover:bg-[#123F69]"
      >
        <span>{data.openMapLabel}</span>
        <ArrowUpRight size={10} strokeWidth={1.8} />
      </a>
    </div>

    <!-- CONTACT -->
    <div
      class="rounded-[12px] border border-[#E1EAF0] bg-white p-3 shadow-[0_4px_16px_rgba(16,47,70,.035)] sm:p-3.5"
    >
      <p
        class="text-[8px] font-bold tracking-[0.08em] text-[#173B53] uppercase"
      >
        {data.contactHeading}
      </p>

      <div class="mt-3 space-y-2.5">
        <!-- Phone -->
        <a href={data.phone.href} class="group flex items-center gap-2">
          <div
            class="grid size-6 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
          >
            <Phone size={11} strokeWidth={1.8} />
          </div>

          <span class="text-[8px] font-medium text-[#647984]">
            {data.phone.label}
          </span>
        </a>

        <!-- Email -->
        <a href={data.email.href} class="group flex min-w-0 items-center gap-2">
          <div
            class="grid size-6 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
          >
            <Mail size={11} strokeWidth={1.8} />
          </div>

          <span class="truncate text-[8px] font-medium text-[#647984]">
            {data.email.label}
          </span>
        </a>

        <!-- Instagram -->
        <a
          href={data.instagram.target.href}
          target={data.instagram.target.type === "external"
            ? "_blank"
            : undefined}
          rel={data.instagram.target.type === "external"
            ? "noopener noreferrer"
            : undefined}
          download={data.instagram.target.type === "file" &&
          data.instagram.target.download
            ? true
            : undefined}
          class="group flex items-center gap-2"
        >
          <div
            class="grid size-6 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
          >
            <AtSign size={11} strokeWidth={1.8} />
          </div>

          <span class="text-[8px] font-medium text-[#647984]">
            {data.instagram.label}
          </span>

          <ArrowUpRight
            size={9}
            strokeWidth={1.8}
            class="ml-auto text-[#9AAAB4]"
          />
        </a>

        <!-- Hours -->
        <div class="flex items-start gap-2">
          <div
            class="grid size-6 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
          >
            <Clock3 size={11} strokeWidth={1.8} />
          </div>

          <span class="text-[8px] leading-[1.4] text-[#647984]">
            {data.hours.days}<br />
            {data.hours.time}
          </span>
        </div>
      </div>
    </div>
  </div>
</div>
