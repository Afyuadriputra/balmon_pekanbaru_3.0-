<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import type { ConnectData } from '../../data/07-connect';

	let { data }: { data: ConnectData['finalCTA'] } = $props();
</script>

<div
	class="flex min-h-[54px] flex-col items-start justify-between gap-3 rounded-[14px] bg-[#071B2C] p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-2.5"
>
	<div class="min-w-0">
		<p class="text-[0.5rem] font-bold tracking-[0.14em] text-[#62C9F4] uppercase">
			{data.brand}
		</p>

		<h3
			class="mt-0.5 text-xs leading-snug font-semibold tracking-[-0.015em] text-white"
		>
			{data.title}
		</h3>
	</div>

	<a
		href={data.action.target.href}
		target={data.action.target.type === 'external' ? '_blank' : undefined}
		rel={data.action.target.type === 'external' ? 'noopener noreferrer' : undefined}
		download={data.action.target.type === 'file' && data.action.target.download ? true : undefined}
		class="group inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-[0.5625rem] font-bold text-[#174F82] transition-[background-color,color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:bg-[#EAF4F9] focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:outline-none active:scale-[0.985] motion-reduce:transition-none"
	>
		<span>{data.action.label}</span>

		<ArrowRight
			size={12}
			strokeWidth={1.8}
			class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
		/>
	</a>
</div>
