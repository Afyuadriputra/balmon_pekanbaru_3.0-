<script lang="ts">
  import { ArrowRight, MapPinned, RadioTower } from "@lucide/svelte";

  import heroImage from "../../assets/hero.webp";
  import mobileHeroImage from "../../assets/mobile_hero.optimized.webp";
  import type { LinkSource } from "$lib/content/media";

  type HeroData = {
    eyebrow: string;
    title: string;
    description: string;
    primaryAction: { label: string; target: LinkSource };
    secondaryAction: { label: string; target: LinkSource };
  };

  let { data }: { data: HeroData } = $props();
</script>

<section
  id="hero"
  class="relative isolate -mt-[73px] h-svh overflow-hidden bg-white pt-[73px] xl:-mt-[87px] xl:pt-[87px]"
  aria-labelledby="hero-title"
>
  <!-- Responsive background -->
  <picture class="pointer-events-none absolute inset-0 z-0 block size-full">
    <source media="(min-width: 1024px)" srcset={heroImage} />

    <img
      src={mobileHeroImage}
      alt=""
      aria-hidden="true"
      width="941"
      height="1672"
      loading="eager"
      fetchpriority="high"
      decoding="sync"
      class="size-full object-cover object-center"
    />
  </picture>

  <!-- Content safe area -->
  <div
    class="relative z-10 flex h-full w-full items-start px-5 pt-[11svh] sm:px-7 sm:pt-[12svh] lg:absolute lg:inset-y-0 lg:left-[6%] lg:w-[31%] lg:max-w-[500px] lg:items-center lg:px-0 lg:pt-0 2xl:left-[7%]"
  >
    <div
      class="w-full max-w-[390px] sm:max-w-[430px] lg:max-w-none lg:-translate-y-[3%]"
    >
      <!-- Eyebrow -->
      <div class="mb-3 flex items-center gap-2 sm:mb-4">
        <span
          class="h-5 w-[3px] rounded-full bg-[#C7942F] sm:h-6"
          aria-hidden="true"
        ></span>

        <RadioTower
          size={15}
          strokeWidth={1.9}
          class="shrink-0 text-[#174F82]"
        />

        <span
          class="text-[9px] font-bold tracking-[.11em] text-[#174F82] uppercase sm:text-[10px] lg:text-[11px]"
        >
          {data.eyebrow}
        </span>
      </div>

      <!-- Title -->
      <h1
        id="hero-title"
        class="max-w-[380px] text-[clamp(2.15rem,10vw,3.25rem)] leading-[.98] font-semibold tracking-[-.055em] text-[#0B2F4A] sm:max-w-[430px] lg:max-w-[480px] lg:text-[clamp(2.4rem,3.6vw,4.25rem)]"
      >
        {data.title}
      </h1>

      <!-- Description -->
      <p
        class="mt-4 max-w-[360px] text-[13px] leading-5.5 font-medium text-[#3F5665] sm:max-w-[410px] sm:text-[14px] sm:leading-6 lg:mt-5 lg:max-w-[450px] lg:text-[15px] lg:leading-7"
      >
        {data.description}
      </p>

      <!-- Actions -->
      <div
        class="mt-5 flex flex-wrap items-center gap-3 sm:mt-6 lg:mt-7 lg:gap-4"
      >
        <a
          href={data.primaryAction.target.href}
          target={data.primaryAction.target.type === "external"
            ? "_blank"
            : undefined}
          rel={data.primaryAction.target.type === "external"
            ? "noopener noreferrer"
            : undefined}
          download={data.primaryAction.target.type === "file" &&
          data.primaryAction.target.download
            ? true
            : undefined}
          data-sveltekit-preload-data="hover"
          class="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#123F69] px-4 text-[12px] font-semibold text-white shadow-[0_8px_22px_rgba(11,47,74,.18)] transition duration-150 hover:-translate-y-px hover:bg-[#0B3154] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#174F82]/25 motion-reduce:transform-none sm:min-h-12 sm:px-5 sm:text-[13px]"
        >
          <span>{data.primaryAction.label}</span>

          <ArrowRight
            size={15}
            strokeWidth={1.9}
            class="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </a>

        <a
          href={data.secondaryAction.target.href}
          target={data.secondaryAction.target.type === "external"
            ? "_blank"
            : undefined}
          rel={data.secondaryAction.target.type === "external"
            ? "noopener noreferrer"
            : undefined}
          download={data.secondaryAction.target.type === "file" &&
          data.secondaryAction.target.download
            ? true
            : undefined}
          data-sveltekit-preload-data="hover"
          class="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#BFCED7] bg-white/75 px-4 text-[12px] font-semibold text-[#123F69] backdrop-blur-sm transition duration-150 hover:border-[#174F82]/40 hover:bg-white hover:text-[#0B3154] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#174F82]/20 sm:min-h-12 sm:text-[13px]"
        >
          <MapPinned size={15} strokeWidth={1.9} />

          <span>{data.secondaryAction.label}</span>

          <ArrowRight
            size={13}
            strokeWidth={1.8}
            class="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </a>
      </div>

      <!-- Identity -->
      <div
        class="mt-5 flex items-center gap-3 text-[10px] font-semibold text-[#536A78] sm:mt-6 sm:text-[11px] lg:mt-7"
      >
        <span class="h-px w-7 bg-[#C7942F] sm:w-8"></span>
        <span>Spektrum tertib · komunikasi andal</span>
      </div>
    </div>
  </div>
</section>
