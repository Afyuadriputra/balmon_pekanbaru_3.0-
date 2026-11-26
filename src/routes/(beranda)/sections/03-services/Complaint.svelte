<script lang="ts">
	import { ArrowRight, Clock3, Headphones } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { ServicesData } from '../../data/03-services';
	import MediaFrame from '$lib/components/molecules/MediaFrame.svelte';

	let { data }: { data: ServicesData['complaint'] } = $props();
</script>

<Card.Root
	class="group relative isolate overflow-hidden rounded-2xl border-0 bg-[#102F46] py-0 shadow-none"
>
	<MediaFrame image={data.image} ratio={data.ratio} label={data.label} fill />
	<div
		class="absolute inset-0 bg-linear-to-r from-[#061F36]/95 via-[#092E4B]/85 to-[#092E4B]/35"
		aria-hidden="true"
	></div>

	<Card.Content
		class="relative z-10 flex min-h-[350px] flex-col justify-between gap-6 p-5 sm:p-7 lg:min-h-[265px] lg:flex-row lg:items-end lg:p-8"
	>
		<div class="max-w-[790px] min-w-0">
			<div class="flex flex-wrap items-center gap-2">
				<p class="flex items-center gap-2 text-[0.6875rem] font-medium text-white/90">
					<Headphones size={17} aria-hidden="true" />
					{data.eyebrow}
				</p>
				<span
					class="rounded-full bg-[#FFF0BD] px-3 py-1 text-[0.625rem] font-semibold text-[#76540E]"
					>{data.badge}</span
				>
			</div>

			<h3
				class="mt-4 max-w-[33ch] text-[clamp(1.4rem,3vw,2rem)] leading-[1.13] font-semibold tracking-[-.035em] text-white"
			>
				{data.label}
			</h3>

			<p class="mt-3 max-w-[85ch] text-xs leading-[1.7] text-white/90 sm:text-sm">
				{data.description}
			</p>

			<div
				class="mt-4 flex w-fit max-w-full items-start gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2.5 text-[#FFF0BD]"
			>
				<Clock3 size={16} class="mt-0.5 shrink-0" aria-hidden="true" />
				<p class="text-[0.6875rem] leading-[1.5] font-medium">{data.slaNotice}</p>
			</div>
		</div>

		<Button
			href={data.target.href}
			variant="secondary"
			class="group/btn min-h-11 w-full shrink-0 rounded-lg bg-white px-5 text-xs font-semibold text-[#102F46] shadow-none hover:bg-[#E8F3FB] sm:w-fit"
		>
			{data.actionLabel}
			<ArrowRight
				size={16}
				class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
				aria-hidden="true"
			/>
		</Button>
	</Card.Content>
</Card.Root>
