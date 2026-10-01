<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import type { RoleData } from '../../data/02-role';
	import { reveal } from '$lib/actions/reveal';

	let { data }: { data: RoleData['about'] } = $props();
</script>

<div use:reveal class="flex size-full flex-col justify-center lg:pr-5">
	<div class="flex items-center gap-3">
		<span class="h-6 w-[2px] rounded-full bg-[#0874D1]"></span>

		<p class="text-[9px] font-bold tracking-[0.3em] text-[#1761A0] uppercase sm:text-[10px]">
			{data.eyebrow}
		</p>
	</div>

	<h2
		id="about-title"
		class="mt-5 max-w-[470px] text-[clamp(2.45rem,4vw,4.6rem)] leading-[0.86] font-bold tracking-[-0.068em] text-[#102F46]"
	>
		{data.title.first}

		<span class="block text-[#1761D1]">
			{data.title.second}
		</span>
	</h2>

	<p class="mt-5 max-w-[390px] text-[12px] leading-[1.7] text-[#607482] sm:text-[13px]">
		{data.description}
	</p>

	<a
		href={data.action.target.href}
		target={data.action.target.type === 'external' ? '_blank' : undefined}
		rel={data.action.target.type === 'external' ? 'noopener noreferrer' : undefined}
		download={data.action.target.type === 'file' && data.action.target.download ? true : undefined}
		class="group mt-6 inline-flex min-h-11 w-fit items-center gap-4 rounded-full bg-[#0867E8] px-5 text-[10px] font-semibold text-white shadow-[0_10px_24px_rgba(8,103,232,.16)] transition duration-200 hover:-translate-y-px hover:bg-[#075BC9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0867E8]/30 focus-visible:ring-offset-2"
	>
		<span>{data.action.label}</span>

		<span class="grid size-6 place-items-center rounded-full bg-white/12">
			<ArrowRight
				size={12}
				strokeWidth={1.8}
				class="transition-transform duration-200 group-hover:translate-x-0.5"
			/>
		</span>
	</a>
</div>