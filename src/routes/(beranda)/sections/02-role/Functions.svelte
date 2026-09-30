<script lang="ts">
  import { Activity, Crosshair, Ruler, ShieldCheck } from "@lucide/svelte";
  import type { RoleData } from "../../data/02-role";
  import { reveal } from "$lib/actions/reveal";
  import { stagger } from "$lib/actions/stagger";

  let { data }: { data: RoleData["functions"] } = $props();

  const icons: Record<string, typeof Activity> = {
    activity: Activity,
    crosshair: Crosshair,
    ruler: Ruler,
    "shield-check": ShieldCheck,
  } as const;
</script>

<div class="grid h-full grid-cols-[1.45fr_1fr] gap-2.5 sm:gap-3">
  <!-- Main image -->
  <div
    use:reveal
    class="relative aspect-[4/3] overflow-hidden rounded-[15px] bg-[#EAF1F5]"
  >
    <img
      src={data.image.source.src}
      alt={data.image.alt}
      loading="lazy"
      decoding="async"
      class="absolute inset-0 size-full object-cover"
    />

    <!-- Image caption -->
    <div class="absolute inset-x-3 bottom-3">
      <div
        class="inline-flex rounded-lg bg-white/90 px-3 py-2 backdrop-blur-sm"
      >
        <p class="text-[9px] font-semibold text-[#17364C]">
          {data.caption}
        </p>
      </div>
    </div>
  </div>

  <!-- Function panel -->
  <div
    class="flex aspect-[4/3] flex-col overflow-hidden rounded-[15px] bg-[#0755B5] p-3 sm:p-3.5"
  >
    <div class="flex items-center justify-between">
      <p class="text-[9px] font-bold tracking-[0.13em] text-white/85 uppercase">
        {data.eyebrow}
      </p>

      <span class="text-[9px] font-medium text-white/80">
        {data.rangeLabel}
      </span>
    </div>

    <div
      use:stagger
      class="mt-3 grid min-h-0 flex-1 grid-cols-2 overflow-hidden rounded-lg bg-white/[0.06]"
    >
      {#each data.items as item}
        {@const Icon = icons[item.icon] ?? Activity}

        <div
          data-motion-item
          class="group flex min-w-0 flex-col items-center justify-center border border-white/[0.07] px-2 text-center transition-colors duration-200 hover:bg-white/10"
        >
          <div
            class="grid size-8 place-items-center rounded-full bg-white/[0.08] transition-transform duration-200 group-hover:scale-105"
          >
            <Icon size={17} strokeWidth={1.6} class="text-white" />
          </div>

          <span
            class="mt-2 text-[8.5px] leading-3 font-semibold text-white sm:text-[9px]"
          >
            {item.title}
          </span>
        </div>
      {/each}
    </div>
  </div>
</div>
