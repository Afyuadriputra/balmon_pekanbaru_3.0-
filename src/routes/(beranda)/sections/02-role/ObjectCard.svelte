<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import type { RoleData } from '../../data/02-role';

	type Item = RoleData['monitoredObjects'][number];

	let {
		item,
		number
	}: {
		item: Item;
		number: string;
	} = $props();
</script>

<div
	class="group relative size-full min-h-[180px] overflow-hidden rounded-[24px] bg-[#E2EDF2] shadow-[0_14px_38px_rgba(16,47,70,.08)] ring-1 ring-[#DCE7EE] transition duration-300 hover:-translate-y-0.5"
>
	<img
		src={item.image.source.src}
		alt={item.image.alt}
		width={item.image.width}
		height={item.image.height}
		loading="lazy"
		decoding="async"
		class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
	/>

	<div class="absolute inset-0 bg-gradient-to-t from-[#061F38]/90 via-[#061F38]/5 to-transparent"></div>

	<div class="absolute top-4 left-4 flex items-center gap-2.5 text-white/90">
		<span class="text-[9px] font-bold">{number}</span>
		<span class="h-px w-6 bg-white/45"></span>
	</div>

	<div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
		<p class="max-w-[165px] text-[14px] leading-[1.02] font-bold tracking-[-0.035em] text-white sm:text-[16px] xl:text-[18px]">
			{item.label}
		</p>

		<span
			class="grid size-9 shrink-0 place-items-center rounded-full border border-white/40 bg-[#123F69]/35 text-white backdrop-blur-md transition duration-200 group-hover:bg-[#0874D1]"
			aria-hidden="true"
		>
			<ArrowRight size={16} strokeWidth={1.6} />
		</span>
	</div>
</div>