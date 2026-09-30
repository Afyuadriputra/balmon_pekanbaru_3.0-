<script lang="ts">
  import { ArrowUpRight, Headphones } from "@lucide/svelte";
  import type { ServicesData } from "../../data/03-services";
  import { reveal } from "$lib/actions/reveal";

  let { data }: { data: ServicesData["complaint"] } = $props();
</script>

<a
  use:reveal
  href={data.target.href}
  target={data.target.type === "external" ? "_blank" : undefined}
  rel={data.target.type === "external" ? "noopener noreferrer" : undefined}
  download={data.target.type === "file" && data.target.download
    ? true
    : undefined}
  class="group relative block aspect-[5/2] min-h-0 overflow-hidden rounded-[12px] bg-[#0755B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755B5]/30 focus-visible:ring-offset-2 sm:rounded-[14px]"
  aria-label={data.ariaLabel}
>
  <img
    src={data.image.source.src}
    alt={data.image.alt}
    loading="lazy"
    decoding="async"
    class="absolute inset-0 size-full object-cover"
  />

  <!-- Scrim -->
  <div
    class="absolute inset-0 bg-gradient-to-r from-[#034384]/85 via-[#0755B5]/35 to-transparent"
  ></div>

  <!-- Content -->
  <div
    class="relative flex h-full items-center justify-between gap-2 px-2.5 py-2 sm:gap-3 sm:px-4 sm:py-3"
  >
    <div class="flex min-w-0 items-center gap-2 sm:gap-3">
      <div
        class="grid size-7 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur-sm sm:size-9"
      >
        <Headphones
          size={14}
          strokeWidth={1.7}
          class="text-white sm:size-[17px]"
        />
      </div>

      <div class="min-w-0">
        <p
          class="text-[6.5px] font-bold tracking-[0.1em] text-white/60 uppercase sm:text-[8px]"
        >
          {data.eyebrow}
        </p>

        <h3
          class="mt-0.5 truncate text-[9px] leading-tight font-bold text-white sm:text-[13px]"
        >
          {data.label}
        </h3>
      </div>
    </div>

    <span
      class="grid size-6 shrink-0 place-items-center rounded-full bg-white text-[#0755B5] shadow-sm sm:size-8"
    >
      <ArrowUpRight size={12} strokeWidth={1.8} class="sm:size-[15px]" />
    </span>
  </div>
</a>
