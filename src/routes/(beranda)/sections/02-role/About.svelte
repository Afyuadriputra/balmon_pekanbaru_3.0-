<script lang="ts">
  import { ArrowUpRight } from "@lucide/svelte";
  import type { RoleData } from "../../data/02-role";
  import { reveal } from "$lib/actions/reveal";

  let { data }: { data: RoleData["about"] } = $props();
</script>

<div use:reveal class="flex h-full flex-col justify-center">
  <p
    class="text-[9px] font-bold tracking-[0.16em] text-[#174F82] uppercase sm:text-[10px]"
  >
    {data.eyebrow}
  </p>

  <h2
    id="about-title"
    class="mt-3 max-w-[500px] text-[clamp(2.45rem,4.25vw,4.4rem)] leading-[0.9] font-bold tracking-[-0.065em] text-[#102F46]"
  >
    {data.title.first}
    <span class="block text-[#1761A0]">
      {data.title.second}
    </span>
  </h2>

  <p
    class="mt-5 max-w-[390px] text-[12px] leading-[1.65] text-[#526775] sm:text-[13px]"
  >
    {data.description}
  </p>

  <a
    href={data.action.target.href}
    target={data.action.target.type === "external" ? "_blank" : undefined}
    rel={data.action.target.type === "external"
      ? "noopener noreferrer"
      : undefined}
    download={data.action.target.type === "file" && data.action.target.download
      ? true
      : undefined}
    class="group mt-6 inline-flex min-h-9 w-fit items-center gap-2 rounded-lg border border-[#B7CBD8] px-3.5 text-[10px] font-semibold text-[#174F82] transition-all duration-200 hover:border-[#174F82] hover:bg-[#174F82] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174F82]/20"
  >
    <span>{data.action.label}</span>

    <ArrowUpRight
      size={13}
      strokeWidth={1.8}
      class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  </a>
</div>
