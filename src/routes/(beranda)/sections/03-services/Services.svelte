<script lang="ts">
  import { ArrowUpRight, FileText, MessageCircle, Radio } from "@lucide/svelte";
  import type { ServicesData } from "../../data/03-services";
  import { stagger } from "$lib/actions/stagger";

  let { data }: { data: ServicesData["services"]["items"] } = $props();

  const icons = {
    "file-text": FileText,
    "message-circle": MessageCircle,
    radio: Radio,
  } as const;
</script>

<div use:stagger class="grid grid-cols-3 gap-1.5 sm:gap-3">
  {#each data as service}
    {@const Icon = icons[service.icon]}

    <a
      data-motion-item
      href={service.target.href}
      target={service.target.type === "external" ? "_blank" : undefined}
      rel={service.target.type === "external"
        ? "noopener noreferrer"
        : undefined}
      download={service.target.type === "file" && service.target.download
        ? true
        : undefined}
      class="group relative aspect-[4/3] overflow-hidden rounded-[10px] bg-[#EAF1F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755B5]/25 focus-visible:ring-offset-2 sm:rounded-[13px]"
    >
      <img
        src={service.image.source.src}
        alt={service.image.alt}
        loading="lazy"
        decoding="async"
        class="absolute inset-0 size-full object-cover"
      />

      <!-- Overlay -->
      <div
        class="absolute inset-0 bg-gradient-to-t from-[#092F4A]/85 via-[#092F4A]/10 to-transparent"
      ></div>

      <!-- Icon -->
      <div
        class="absolute top-1.5 left-1.5 grid size-6 place-items-center rounded-full bg-white/90 text-[#0755B5] shadow-sm backdrop-blur-sm sm:top-3 sm:left-3 sm:size-8"
      >
        <Icon size={11} strokeWidth={1.8} class="sm:size-[15px]" />
      </div>

      <!-- Arrow -->
      <div
        class="absolute top-1.5 right-1.5 grid size-5 place-items-center rounded-full bg-white/90 text-[#174F82] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 sm:top-3 sm:right-3 sm:size-7"
      >
        <ArrowUpRight size={10} strokeWidth={1.8} class="sm:size-[13px]" />
      </div>

      <!-- Label -->
      <div class="absolute inset-x-0 bottom-0 p-1.5 sm:p-3">
        <h3
          class="text-[7px] leading-[1.2] font-bold text-white sm:text-[10px]"
        >
          {service.label}
        </h3>

        <!-- Description only on larger screens -->
        <p class="mt-1 hidden text-[8px] leading-3 text-white/70 sm:block">
          {service.description}
        </p>
      </div>
    </a>
  {/each}
</div>
