<script lang="ts">
  import { ArrowRight } from "@lucide/svelte";
  import type { ConnectData } from "../../data/07-connect";
  import { reveal } from "$lib/actions/reveal";

  let { data }: { data: ConnectData["education"] } = $props();
</script>

<div
  use:reveal
  class="flex min-h-full flex-col justify-center px-1 py-2 sm:px-2 lg:py-4"
>
  <!-- Eyebrow -->
  <p
    class="text-[8px] font-bold tracking-[0.16em] text-[#174F82] uppercase sm:text-[9px]"
  >
    {data.eyebrow}
  </p>

  <!-- Heading -->
  <h2
    id="education-contact-title"
    class="mt-2.5 max-w-[390px] text-[clamp(2rem,4vw,3.6rem)] leading-[0.9] font-bold tracking-[-0.065em] text-[#102F46]"
  >
    {data.title.first}
    <span class="block text-[#1761A0]">{data.title.second}</span>
  </h2>

  <!-- Description -->
  <p
    class="mt-3 max-w-[320px] text-[9px] leading-[1.55] text-[#526775] sm:text-[10px] sm:leading-[1.6]"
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
    class="group mt-4 inline-flex min-h-8 w-fit items-center gap-2 rounded-md border border-[#AFC7D6] bg-white px-3.5 text-[9px] font-semibold text-[#1761A0] shadow-[0_2px_8px_rgba(16,47,70,.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1761A0] hover:bg-[#1761A0] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1761A0]/25 sm:min-h-9 sm:text-[10px]"
  >
    <span>{data.action.label}</span>

    <ArrowRight
      size={12}
      strokeWidth={1.8}
      class="transition-transform duration-200 group-hover:translate-x-0.5"
    />
  </a>
</div>
