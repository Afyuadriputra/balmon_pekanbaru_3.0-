<script lang="ts">
  import {
    ArrowUpRight,
    CircleHelp,
    RadioTower,
    ShieldCheck,
    Waves,
  } from "@lucide/svelte";

  import type { QuickAccessData } from "../../data/01-intro";
  import { stagger } from "$lib/actions/stagger";

  let { data }: { data: QuickAccessData } = $props();

  const icons = {
    waves: Waves,
    "shield-check": ShieldCheck,
    "radio-tower": RadioTower,
    "circle-help": CircleHelp,
  } as const;
</script>

<nav
  aria-label="Akses cepat"
  data-sveltekit-preload-data="hover"
  class="relative z-20 -mt-10 px-4 sm:-mt-12 sm:px-6 lg:-mt-14"
>
  <div class="mx-auto max-w-[1280px]">
    <div use:stagger class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {#each data as item}
        {@const Icon = icons[item.icon]}

        <a
          data-motion-item
          href={item.target.href}
          target={item.target.type === "external" ? "_blank" : undefined}
          rel={item.target.type === "external"
            ? "noopener noreferrer"
            : undefined}
          download={item.target.type === "file" && item.target.download
            ? true
            : undefined}
          class="group flex min-h-[100px] items-center justify-between gap-3 rounded-2xl border border-[#DFE8EE] bg-white p-4 shadow-[0_12px_35px_rgba(18,57,91,.08)] transition duration-200 hover:-translate-y-1 hover:border-[#BFD8E6] hover:shadow-[0_18px_42px_rgba(18,57,91,.12)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#01AFEE]/25 motion-reduce:transform-none sm:p-5"
        >
          <div class="flex min-w-0 items-center gap-3">
            <span
              class={[
                "grid size-10 shrink-0 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-105 sm:size-11",
                item.priority
                  ? "bg-[#9B0010]/[.07] text-[#9B0010]"
                  : "bg-[#EEF6FA] text-[#174F82]",
              ]}
            >
              <Icon size={19} strokeWidth={1.8} />
            </span>

            <span class="min-w-0">
              <span
                class={[
                  "block text-[11.5px] leading-4.5 font-bold sm:text-[13px]",
                  item.priority ? "text-[#7E1720]" : "text-[#17344A]",
                ]}
              >
                {item.label}
              </span>

              <span
                class="mt-1 block text-[9.5px] leading-4 text-[#526775] sm:text-[10.5px]"
              >
                {item.description}
              </span>
            </span>
          </div>

          <ArrowUpRight
            size={15}
            strokeWidth={1.8}
            class={[
              "shrink-0 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
              item.priority
                ? "text-[#9B0010]/50 group-hover:text-[#9B0010]"
                : "text-[#78909E]/50 group-hover:text-[#174F82]",
            ]}
          />
        </a>
      {/each}
    </div>
  </div>
</nav>
