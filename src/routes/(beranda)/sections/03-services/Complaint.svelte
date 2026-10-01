<script lang="ts">
	import { ArrowUpRight, Headphones } from '@lucide/svelte';
	import type { ServicesData } from '../../data/03-services';
	import { reveal } from '$lib/actions/reveal';

	let { data }: { data: ServicesData['complaint'] } = $props();
</script>

<a
	use:reveal
	href={data.target.href}
	target={data.target.type === 'external' ? '_blank' : undefined}
	rel={data.target.type === 'external' ? 'noopener noreferrer' : undefined}
	download={data.target.type === 'file' && data.target.download
		? true
		: undefined}
	class="group relative block size-full overflow-hidden rounded-[22px] bg-[#0755B5] shadow-[0_12px_34px_rgba(7,85,181,.11)] ring-1 ring-[#0755B5]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755B5]/30 focus-visible:ring-offset-2 lg:rounded-[24px]"
	aria-label={data.ariaLabel}
>
	<img
		src={data.image.source.src}
		alt={data.image.alt}
		width={data.image.width}
		height={data.image.height}
		loading="lazy"
		decoding="async"
		class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
	/>

	<div
		class="absolute inset-0 bg-gradient-to-r from-[#034384]/88 via-[#0755B5]/48 to-[#0755B5]/10"
	></div>

	<div class="relative flex size-full items-end justify-between gap-4 p-5 lg:p-4 xl:p-5">
		<div class="min-w-0">
			<div
				class="mb-3 grid size-9 place-items-center rounded-full border border-white/15 bg-white/12 text-white backdrop-blur-sm"
			>
				<Headphones size={16} strokeWidth={1.7} />
			</div>

			<p class="text-[8px] font-bold tracking-[0.17em] text-white/65 uppercase">
				{data.eyebrow}
			</p>

			<h3
				class="mt-1 max-w-[260px] text-[15px] leading-[1.02] font-bold tracking-[-0.03em] text-white xl:text-[18px]"
			>
				{data.label}
			</h3>
		</div>

		<span
			class="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#0755B5] shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
			aria-hidden="true"
		>
			<ArrowUpRight size={15} strokeWidth={1.8} />
		</span>
	</div>
</a>