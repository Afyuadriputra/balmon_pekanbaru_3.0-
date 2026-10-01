<script lang="ts">
	import {
		ArrowUpRight,
		FileText,
		MessageCircle,
		Radio
	} from '@lucide/svelte';

	import type { ServicesData } from '../../data/03-services';

	type Service = ServicesData['services']['items'][number];

	let {
		service,
		number,
		wide = false
	}: {
		service: Service;
		number: string;
		wide?: boolean;
	} = $props();

	const icons = {
		'file-text': FileText,
		'message-circle': MessageCircle,
		radio: Radio
	} as const;

	const Icon = $derived(icons[service.icon]);
</script>

<a
	href={service.target.href}
	target={service.target.type === 'external' ? '_blank' : undefined}
	rel={service.target.type === 'external'
		? 'noopener noreferrer'
		: undefined}
	download={service.target.type === 'file' && service.target.download
		? true
		: undefined}
	class="group relative block size-full overflow-hidden rounded-[20px] bg-[#E5EEF3] shadow-[0_10px_30px_rgba(16,47,70,.07)] ring-1 ring-[#DCE7EE]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0874D1]/25 lg:rounded-[24px]"
>
	<img
		src={service.image.source.src}
		alt={service.image.alt}
		loading="lazy"
		decoding="async"
		class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
	/>

	<div
		class="absolute inset-0 bg-gradient-to-t from-[#082D47]/88 via-[#082D47]/12 to-transparent"
	></div>

	<div class="absolute top-4 left-4 flex items-center gap-2.5">
		<span class="text-[8px] font-bold text-white/80">
			{number}
		</span>

		<span class="h-px w-6 bg-white/35"></span>
	</div>

	<div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 xl:p-5">
		<div class="flex min-w-0 items-end gap-3">
			<div
				class="grid size-8 shrink-0 place-items-center rounded-full bg-white/92 text-[#0755B5]"
			>
				<Icon size={14} strokeWidth={1.7} />
			</div>

			<div class="min-w-0">
				<h3
					class={[
						'font-bold tracking-[-0.025em] text-white',
						wide
							? 'text-[15px] leading-[1.05] xl:text-[18px]'
							: 'text-[12px] leading-[1.05] xl:text-[15px]'
					]}
				>
					{service.label}
				</h3>

				{#if wide}
					<p
						class="mt-1 hidden max-w-[430px] text-[9px] leading-[1.45] text-white/65 sm:block xl:text-[10px]"
					>
						{service.description}
					</p>
				{/if}
			</div>
		</div>

		<span
			class="grid size-8 shrink-0 place-items-center rounded-full border border-white/35 bg-[#123F69]/25 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-[#0874D1]"
			aria-hidden="true"
		>
			<ArrowUpRight size={14} strokeWidth={1.7} />
		</span>
	</div>
</a>