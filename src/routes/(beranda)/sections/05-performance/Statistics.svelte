<script lang="ts">
  import {
    Activity,
    ArrowRight,
    BarChart3,
    FileCheck2,
    FileText,
    Landmark,
    RadioTower,
    ScrollText,
    TriangleAlert,
  } from "@lucide/svelte";
  import type { PerformanceData } from "../../data/05-performance";
  import { reveal } from "$lib/actions/reveal";
  import { stagger } from "$lib/actions/stagger";

  let { data }: { data: PerformanceData["statistics"] } = $props();

  const icons = {
    activity: Activity,
    "bar-chart-3": BarChart3,
    "file-check-2": FileCheck2,
    "file-text": FileText,
    landmark: Landmark,
    "radio-tower": RadioTower,
    "scroll-text": ScrollText,
    "triangle-alert": TriangleAlert,
  } as const;
</script>

<div class="space-y-5 sm:space-y-6 lg:space-y-7">
  <!-- =====================================================
		INTRO + KPI
	===================================================== -->
  <div class="grid items-end gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
    <!-- Editorial intro -->
    <div use:reveal>
      <p
        class="text-[9px] font-bold tracking-[0.16em] text-[#174F82] uppercase sm:text-[10px]"
      >
        {data.eyebrow}
      </p>

      <h2
        id="statistics-title"
        class="mt-2.5 max-w-[420px] text-[clamp(2.35rem,4.4vw,4.2rem)] leading-[0.91] font-bold tracking-[-0.065em] text-[#102F46]"
      >
        {data.title.first}
        <span class="block text-[#1761A0]">{data.title.second}</span>
      </h2>

      <p
        class="mt-4 max-w-[340px] text-[11px] leading-[1.6] text-[#526775] sm:text-[12px]"
      >
        {data.description}
      </p>

      <a
        href={data.action.target.href}
        target={data.action.target.type === "external" ? "_blank" : undefined}
        rel={data.action.target.type === "external"
          ? "noopener noreferrer"
          : undefined}
        download={data.action.target.type === "file" &&
        data.action.target.download
          ? true
          : undefined}
        class="group mt-4 inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#B5C9D6] bg-white px-3.5 text-[10px] font-semibold text-[#174F82] shadow-[0_2px_8px_rgba(16,47,70,.03)] transition duration-200 hover:border-[#174F82] hover:bg-[#174F82] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174F82]/20"
      >
        <span>{data.action.label}</span>

        <ArrowRight
          size={13}
          strokeWidth={1.8}
          class="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </a>
    </div>

    <!-- KPI grid -->
    <div use:stagger class="grid grid-cols-2 gap-2 sm:gap-3">
      {#each data.metrics as stat}
        {@const Icon = icons[stat.icon]}

        <div
          data-motion-item
          class="group relative min-h-[92px] overflow-hidden rounded-[14px] bg-white p-3.5 shadow-[0_4px_18px_rgba(16,47,70,.045)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,47,70,.07)] sm:min-h-[105px] sm:p-4"
        >
          <div class="flex items-start justify-between gap-2">
            <span
              class="grid size-7 place-items-center rounded-lg bg-[#EDF5FA] text-[#1761A0]"
            >
              <Icon size={14} strokeWidth={1.8} />
            </span>

            <span
              class="text-[8px] font-semibold tracking-[0.08em] text-[#526775] uppercase"
            >
              {data.metricMetaLabel}
            </span>
          </div>

          <div class="mt-3">
            <p
              class="text-[25px] leading-none font-bold tracking-[-0.055em] text-[#123F69] sm:text-[30px]"
            >
              {stat.value}
            </p>

            <p
              class="mt-1.5 text-[8px] leading-3 font-semibold text-[#526775] sm:text-[9px]"
            >
              {stat.label}
            </p>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- =====================================================
		ANALYTICS
	===================================================== -->
  <div use:reveal class="grid gap-2.5 sm:gap-3 lg:grid-cols-[1.55fr_0.85fr]">
    <!-- Monitoring chart -->
    <div
      class="overflow-hidden rounded-[16px] bg-white p-4 shadow-[0_4px_18px_rgba(16,47,70,.045)] sm:p-5"
    >
      <div class="flex items-start justify-between gap-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="size-1.5 rounded-full bg-[#0874D1]"></span>

            <p
              class="text-[8px] font-bold tracking-[0.13em] text-[#174F82] uppercase"
            >
              {data.chart.eyebrow}
            </p>
          </div>

          <p
            class="mt-1 text-[13px] font-bold tracking-[-0.02em] text-[#102F46] sm:text-[15px]"
          >
            {data.chart.title}
          </p>
        </div>

        <button
          type="button"
          class="shrink-0 rounded-md bg-[#F3F7FA] px-2.5 py-1.5 text-[8px] font-semibold text-[#536C7E] transition hover:bg-[#EAF2F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0874D1]/20"
        >
          {data.chart.year}
        </button>
      </div>

      <!-- Chart placeholder -->
      <div class="relative mt-4 h-[145px] overflow-hidden sm:h-[165px]">
        <!-- subtle baseline -->
        <div class="absolute inset-x-0 bottom-6 h-px bg-[#E8EFF3]"></div>

        <!-- SVG visual placeholder -->
        <svg
          viewBox="0 0 700 180"
          class="absolute inset-x-0 top-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stop-color="#0874D1" stop-opacity="0.18" />
              <stop offset="100%" stop-color="#0874D1" stop-opacity="0" />
            </linearGradient>
          </defs>

          <path d={data.chart.areaPath} fill="url(#areaFill)" />

          <path
            d={data.chart.linePath}
            fill="none"
            stroke="#0874D1"
            stroke-linecap="round"
            stroke-width="3"
          />
        </svg>

        <div
          class="absolute inset-x-0 bottom-0 grid grid-cols-6 text-[7px] font-medium text-[#94A3AC] sm:grid-cols-12"
        >
          {#each data.chart.months as month, index}
            <span class={index >= 6 ? "hidden sm:block" : ""}>{month}</span>
          {/each}
        </div>

        <div
          class="absolute inset-0 grid place-items-center pointer-events-none"
        >
          <span
            class="rounded-full bg-white/85 px-2.5 py-1 text-[7px] font-semibold tracking-[0.08em] text-[#526775] uppercase backdrop-blur-sm"
          >
            {data.chart.placeholder}
          </span>
        </div>
      </div>
    </div>

    <!-- Service distribution -->
    <div
      class="rounded-[16px] bg-white p-4 shadow-[0_4px_18px_rgba(16,47,70,.045)] sm:p-5"
    >
      <div class="flex items-start justify-between gap-3">
        <div>
          <p
            class="text-[8px] font-bold tracking-[0.13em] text-[#174F82] uppercase"
          >
            {data.distribution.eyebrow}
          </p>

          <p
            class="mt-1 text-[13px] font-bold tracking-[-0.02em] text-[#102F46] sm:text-[15px]"
          >
            {data.distribution.title}
          </p>
        </div>

        <button
          type="button"
          class="shrink-0 rounded-md bg-[#F3F7FA] px-2.5 py-1.5 text-[8px] font-semibold text-[#536C7E] transition hover:bg-[#EAF2F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0874D1]/20"
        >
          {data.distribution.year}
        </button>
      </div>

      <div class="mt-4 flex items-center gap-4 sm:gap-5">
        <!-- Donut placeholder -->
        <div
          class="relative size-[104px] shrink-0 rounded-full"
          style={`background: ${data.distribution.gradient};`}
          aria-hidden="true"
        >
          <div
            class="absolute inset-[22px] grid place-items-center rounded-full bg-white"
          >
            <div class="text-center">
              <p class="text-[17px] leading-none font-bold text-[#123F69]">
                {data.distribution.totalValue}
              </p>

              <p
                class="mt-1 text-[6px] font-bold tracking-[0.08em] text-[#526775] uppercase"
              >
                {data.distribution.totalLabel}
              </p>
            </div>
          </div>
        </div>

        <div class="min-w-0 space-y-2">
          {#each data.distribution.items as item}
            <div class="flex items-center gap-2">
              <span
                class="size-1.5 rounded-full"
                style={`background-color:${item.color}`}
              ></span>
              <span class="text-[8px] font-medium text-[#627783]"
                >{item.label}</span
              >
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</div>
