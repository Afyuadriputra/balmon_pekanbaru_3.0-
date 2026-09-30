<script lang="ts">
  import { ArrowRight } from "@lucide/svelte";
  import type { CoverageData } from "../../data/04-coverage";
  import { reveal } from "$lib/actions/reveal";
  import { stagger } from "$lib/actions/stagger";

  let { data }: { data: CoverageData } = $props();
</script>

<div class="flex flex-col gap-4 sm:gap-5 lg:gap-6">
  <!-- =====================================================
		REGION INTRO + MAP
	===================================================== -->
  <div
    class="grid items-center gap-5 lg:grid-cols-[0.56fr_1.44fr] lg:gap-8 xl:grid-cols-[0.55fr_1.45fr] xl:gap-10"
  >
    <!-- =================================================
			EDITORIAL INTRO
		================================================= -->
    <div use:reveal class="flex flex-col justify-center">
      <div class="flex items-center gap-2">
        <span class="size-1.5 rounded-full bg-[#C7942F]" aria-hidden="true"
        ></span>

        <p
          class="text-[9px] font-bold tracking-[0.16em] text-[#174F82] uppercase sm:text-[10px]"
        >
          {data.workRegion.eyebrow}
        </p>
      </div>

      <h2
        id="work-region-title"
        class="mt-2.5 max-w-[470px] text-[clamp(2.3rem,4.6vw,4.45rem)] leading-[0.89] font-bold tracking-[-0.068em] text-[#102F46]"
      >
        {data.workRegion.heading.first}
        <span class="block text-[#1761A0]">
          {data.workRegion.heading.second}
        </span>
      </h2>

      <p
        class="mt-4 max-w-[350px] text-[11px] leading-[1.6] text-[#526775] sm:text-[12px] sm:leading-[1.65]"
      >
        {data.workRegion.description}
      </p>

      <a
        href={data.workRegion.action.target.href}
        target={data.workRegion.action.target.type === "external"
          ? "_blank"
          : undefined}
        rel={data.workRegion.action.target.type === "external"
          ? "noopener noreferrer"
          : undefined}
        download={data.workRegion.action.target.type === "file" &&
        data.workRegion.action.target.download
          ? true
          : undefined}
        class="group mt-4 inline-flex min-h-9 w-fit items-center gap-2 rounded-lg bg-[#123F69] px-3.5 text-[10px] font-semibold text-white shadow-[0_7px_18px_rgba(18,63,105,.12)] transition duration-200 hover:-translate-y-px hover:bg-[#0B3154] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174F82]/25 focus-visible:ring-offset-2 sm:mt-5"
      >
        <span>{data.workRegion.action.label}</span>

        <ArrowRight
          size={13}
          strokeWidth={1.9}
          class="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </a>
    </div>

    <!-- =================================================
			MAP COMPOSITION
		================================================= -->
    <div
      use:reveal
      class="grid grid-cols-[minmax(0,1fr)_92px] gap-2.5 sm:grid-cols-[minmax(0,1fr)_112px] sm:gap-3 lg:grid-cols-[minmax(0,1fr)_128px] xl:grid-cols-[minmax(0,1fr)_145px]"
    >
      <!-- MAP -->
      <div
        class="group relative aspect-[4/3] overflow-hidden rounded-[18px] bg-[#E7F0F5]"
      >
        <!-- Placeholder background -->
        <div
          class="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(35,126,190,.15),transparent_58%)]"
        ></div>

        <!-- Minimal map grid -->
        <div
          class="absolute inset-0 opacity-[0.13]"
          style="background-image:linear-gradient(rgba(23,97,160,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(23,97,160,.35) 1px,transparent 1px);background-size:32px 32px;"
        ></div>

        <!-- Placeholder -->
        <div class="absolute inset-0 flex items-center justify-center">
          <img
            src={data.spectrumContext.image.source.src}
            alt={data.spectrumContext.image.alt}
            loading="lazy"
            decoding="async"
            class="size-full object-cover"
          />
        </div>

        <!-- Location marker -->
        <div
          class="absolute top-[45%] left-[48%] grid size-3 place-items-center rounded-full bg-[#1761A0] ring-4 ring-white/60"
          aria-hidden="true"
        >
          <span class="size-1 rounded-full bg-white"></span>
        </div>

        <!-- Label -->
        <div
          class="absolute bottom-3 left-3 rounded-lg bg-white/85 px-2.5 py-1.5 shadow-sm backdrop-blur-md"
        >
          <p
            class="text-[8px] font-bold tracking-[0.1em] text-[#123F69] uppercase"
          >
            {data.workRegion.map.regionLabel}
          </p>
        </div>
      </div>

      <!-- STATISTICS -->
      <div use:stagger class="grid grid-rows-3 gap-2.5">
        {#each data.workRegion.statistics as stat, index}
          <div
            data-motion-item
            class="group flex min-w-0 flex-col justify-center rounded-[14px] bg-white px-3 shadow-[0_5px_18px_rgba(16,47,70,.045)] transition duration-200 hover:-translate-y-px"
          >
            <span
              class={[
                "text-[25px] leading-none font-bold tracking-[-0.06em] sm:text-[29px] lg:text-[31px]",
                index === 2 ? "text-[#1761A0]" : "text-[#123F69]",
              ]}
            >
              {stat.value}
            </span>

            <span
              class="mt-1 text-[7px] leading-3 font-semibold text-[#526775] sm:text-[8px] lg:text-[9px]"
            >
              {stat.label}
            </span>
          </div>
        {/each}
      </div>
    </div>
  </div>

  <!-- =====================================================
		SPECTRUM CONTEXT
	===================================================== -->
  <section
    class="relative overflow-hidden rounded-[18px] bg-[#062D4A] px-3.5 py-4 sm:px-5 sm:py-5 lg:px-6 lg:py-5"
    aria-labelledby="spectrum-context-title"
  >
    <!-- subtle ambient glow -->
    <div
      class="pointer-events-none absolute -top-24 right-[-60px] size-52 rounded-full bg-[#0874D1]/20 blur-3xl"
      aria-hidden="true"
    ></div>

    <div class="relative">
      <!-- Header -->
      <div class="flex items-end justify-between gap-4">
        <div>
          <p
            class="text-[8px] font-bold tracking-[0.17em] text-[#67CFF7] uppercase sm:text-[9px]"
          >
            {data.spectrumContext.eyebrow}
          </p>

          <h3
            id="spectrum-context-title"
            class="mt-1 text-[17px] leading-[1.05] font-bold tracking-[-0.04em] text-white sm:text-[20px] lg:text-[22px]"
          >
            {data.spectrumContext.title}
          </h3>
        </div>

        <p
          class="hidden max-w-[270px] text-right text-[8px] leading-4 text-white/75 md:block"
        >
          {data.spectrumContext.summary}
        </p>
      </div>

      <!-- =================================================
				BENTO VISUAL GRID
			================================================= -->
      <div
        use:stagger
        class="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-2.5 lg:grid-cols-6"
      >
        {#each data.spectrumContext.items as item, index}
          <a
            data-motion-item
            href={data.spectrumContext.target.href}
            target={data.spectrumContext.target.type === "external"
              ? "_blank"
              : undefined}
            rel={data.spectrumContext.target.type === "external"
              ? "noopener noreferrer"
              : undefined}
            download={data.spectrumContext.target.type === "file" &&
            data.spectrumContext.target.download
              ? true
              : undefined}
            class="group relative aspect-[16/9] overflow-hidden rounded-[11px] bg-[#174968] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#062D4A]"
            aria-label={item.label}
          >
            <!-- IMAGE -->
            <div
              class="absolute inset-0 bg-gradient-to-br from-[#205777] to-[#0B3856]"
            >
              <img
                src={item.image.source.src}
                alt={item.image.alt}
                loading="lazy"
                decoding="async"
                class="size-full object-cover"
              />

              <div
                class="absolute inset-0 opacity-[0.10]"
                style="background-image:radial-gradient(circle at 30% 30%,white 1px,transparent 1px);background-size:18px 18px;"
                aria-hidden="true"
              ></div>
            </div>

            <!-- image scrim -->
            <div
              class="absolute inset-0 bg-gradient-to-t from-[#031B2C]/95 via-[#031B2C]/10 to-transparent"
            ></div>

            <!-- index -->
            <span
              class="absolute top-2 left-2 text-[7px] font-semibold text-white/75"
            >
              0{index + 1}
            </span>

            <!-- label -->
            <div class="absolute inset-x-0 bottom-0 p-2 sm:p-2.5">
              <p
                class="text-[7px] leading-[1.2] font-semibold text-white sm:text-[8px] lg:text-[9px]"
              >
                {item.label}
              </p>
            </div>

            <!-- hover -->
            <div
              class="absolute inset-0 bg-white/0 transition-colors duration-200 group-hover:bg-white/[.06]"
            ></div>
          </a>
        {/each}
      </div>
    </div>
  </section>
</div>
