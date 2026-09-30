<script lang="ts">
	import type { RoleData } from '../../data/02-role';

	import About from './About.svelte';
	import Functions from './Functions.svelte';

	let { data }: { data: RoleData } = $props();
</script>

<section
	id="about"
	class="flex min-h-[100svh] items-center overflow-hidden bg-[#FAFCFD] px-5 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-12"
	aria-labelledby="about-title"
>
	<div class="mx-auto flex w-full max-w-[1280px] flex-col gap-3 sm:gap-4">
		<!-- =====================================================
			TOP COMPOSITION
		===================================================== -->
		<div
			class="grid items-center gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10 xl:grid-cols-[0.75fr_1.25fr] xl:gap-12"
		>
			<!-- LEFT : ABOUT -->
			<div class="min-w-0">
				<About data={data.about} />
			</div>

			<!-- RIGHT : IMAGE + FUNCTIONS -->
			<div class="min-w-0">
				<Functions data={data.functions} />
			</div>
		</div>

		<!-- =====================================================
			BOTTOM VISUAL STRIP
		===================================================== -->
		<div class="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-5">
			{#each data.monitoredObjects as item}
				<div
					class="group relative aspect-[16/9] overflow-hidden rounded-[12px] bg-[#E9F0F4]"
				>
					<img
						src={item.image.source.src}
						alt={item.image.alt}
						loading="lazy"
						decoding="async"
						class="absolute inset-0 size-full object-cover"
					/>

					<!-- Label -->
					<div
						class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2F4A]/80 via-[#0B2F4A]/30 to-transparent px-2.5 pb-2 pt-8"
					>
						<p
							class="text-[8px] leading-3 font-semibold text-white sm:text-[9px]"
						>
							{item.label}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
