<script lang="ts">
	import { ArrowUpRight, RadioTower } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { ServicesData } from '../../data/03-services';
	import MediaFrame from '$lib/components/molecules/MediaFrame.svelte';

	let { data }: { data: ServicesData['services']['measurement'] } = $props();
</script>

<Card.Root
	class="group relative isolate min-h-[365px] overflow-hidden rounded-2xl border border-[#DCE7EE] bg-[#102F46] py-0 shadow-none lg:min-h-[400px]"
>
	<MediaFrame image={data.image} ratio={data.ratio} label={data.title} fill />
	<div
		class="absolute inset-0 bg-linear-to-r from-[#071F33]/95 via-[#071F33]/70 to-[#071F33]/25"
		aria-hidden="true"
	></div>

	<Card.Content
		class="relative z-10 flex min-h-[365px] flex-col justify-between p-5 sm:p-7 lg:min-h-[400px]"
	>
		<div>
			<p class="flex items-center gap-2 text-[0.6875rem] font-medium text-white/90">
				<RadioTower size={17} strokeWidth={1.8} aria-hidden="true" />
				{data.eyebrow}
			</p>

			<h3
				class="mt-4 max-w-[20ch] text-[clamp(1.55rem,3vw,2.3rem)] leading-[1.1] font-semibold tracking-[-.04em] text-white"
			>
				{data.title}
			</h3>

			<p class="mt-3 max-w-[52ch] text-xs leading-[1.65] text-white/90 sm:text-sm">
				{data.description}
			</p>
		</div>

		<div class="mt-6 flex items-end justify-between gap-3 border-t border-white/25 pt-4">
			<div class="flex flex-wrap gap-x-4 gap-y-2">
				{#each data.scope.split(' · ') as scope (scope)}
					<p class="max-w-[22ch] text-[0.6875rem] leading-snug font-semibold text-white sm:text-xs">
						{scope}
					</p>
				{/each}
			</div>

			<Button
				href={data.target.href}
				size="icon"
				variant="secondary"
				aria-label={`Buka ${data.title}`}
				class="size-11 shrink-0 rounded-full bg-white text-[#102F46] shadow-none hover:bg-[#E8F3FB]"
			>
				<ArrowUpRight
					size={19}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
			</Button>
		</div>
	</Card.Content>
</Card.Root>
