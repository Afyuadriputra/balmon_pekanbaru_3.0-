<script lang="ts">
  import { ArrowRight } from "@lucide/svelte";
  import type { UpdatesData } from "../../data/06-updates";
  import { reveal } from "$lib/actions/reveal";

  let { data }: { data: UpdatesData["organization"] } = $props();
</script>

<section
  use:reveal
  class="flex h-full flex-col justify-center"
  aria-labelledby="organization-title"
>
  <!-- Eyebrow -->
  <p
    class="text-[9px] font-bold tracking-[0.16em] text-[#174F82] uppercase sm:text-[10px]"
  >
    {data.eyebrow}
  </p>

  <!-- Heading -->
  <h2
    id="organization-title"
    class="mt-2.5 max-w-[430px] text-[clamp(2.35rem,4.5vw,4.25rem)] leading-[0.91] font-bold tracking-[-0.065em] text-[#102F46]"
  >
    {data.title.first}
    <span class="block text-[#1761A0]">{data.title.second}</span>
  </h2>

  <!-- Description -->
  <p
    class="mt-4 max-w-[350px] text-[11px] leading-[1.6] text-[#526775] sm:text-[12px]"
  >
    {data.description}
  </p>

  <!-- CTA -->
  <a
    href={data.action.target.href}
    target={data.action.target.type === "external" ? "_blank" : undefined}
    rel={data.action.target.type === "external"
      ? "noopener noreferrer"
      : undefined}
    download={data.action.target.type === "file" && data.action.target.download
      ? true
      : undefined}
    class="group mt-5 inline-flex min-h-9 w-fit items-center gap-2 rounded-lg border border-[#B5C9D6] bg-white px-3.5 text-[10px] font-semibold text-[#174F82] shadow-[0_2px_8px_rgba(16,47,70,.03)] transition duration-200 hover:border-[#174F82] hover:bg-[#174F82] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174F82]/20"
  >
    <span>{data.action.label}</span>

    <ArrowRight
      size={13}
      strokeWidth={1.8}
      class="transition-transform duration-200 group-hover:translate-x-0.5"
    />
  </a>
</section>
