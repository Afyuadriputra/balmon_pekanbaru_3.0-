<script lang="ts">
    import type { RoleData } from '../../data/02-role';
    import { reveal } from '$lib/actions/reveal';

    let { data }: { data: RoleData['quote'] } = $props();
</script>

<div
    use:reveal
    class="relative flex size-full min-h-[130px] items-center justify-center py-5 lg:min-h-0 lg:px-5 xl:px-8"
>
    <div class="relative z-10 flex max-w-[900px] flex-col items-center text-center">
        <!-- Watermark kutip besar di tengah persis di belakang teks -->
        <span
            class="pointer-events-none absolute -top-8 left-1/2 -z-10 -translate-x-1/2 select-none text-[110px] leading-none font-black tracking-[-0.08em] text-[#0874D1]/12 sm:-top-12 sm:text-[140px] xl:text-[160px]"
            aria-hidden="true"
        >
            “
        </span>

        <p class="text-[8px] font-bold tracking-[0.26em] text-[#1761A0] uppercase sm:text-[9px]">
            {data.eyebrow}
        </p>

        <p
            class="mt-3 text-[clamp(1.6rem,2.55vw,3rem)] leading-[0.92] font-black tracking-[-0.06em] text-[#102F46] uppercase italic"
        >
            {data.text}
        </p>

        <!-- Garis aksen simetris kiri-kanan -->
        <div class="mt-4 flex items-center justify-center gap-3">
            <span class="h-px w-9 bg-[#0874D1]/45"></span>

            <p class="text-[9px] font-semibold tracking-[0.02em] text-[#607482] sm:text-[10px]">
                {data.accent}
            </p>

            <span class="h-px w-9 bg-[#0874D1]/45"></span>
        </div>
    </div>
</div>