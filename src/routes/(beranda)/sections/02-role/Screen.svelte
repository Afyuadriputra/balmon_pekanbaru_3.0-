<script lang="ts">
	import About from './About.svelte';
	import Functions from './Functions.svelte';

	const monitoredObjects = [
		'Stasiun Radio & TV',
		'Seluler & BTS',
		'Link Microwave',
		'Satelit',
		'Perangkat IoT & Radio Lainnya'
	] as const;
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
				<About />
			</div>

			<!-- RIGHT : IMAGE + FUNCTIONS -->
			<div class="min-w-0">
				<Functions />
			</div>
		</div>

		<!-- =====================================================
			BOTTOM VISUAL STRIP
		===================================================== -->
		<div class="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-5">
			{#each monitoredObjects as item}
				<div
					class="group relative aspect-[16/9] overflow-hidden rounded-[12px] bg-[#E9F0F4]"
				>
					<!-- IMAGE PLACEHOLDER -->
					<div class="absolute inset-0 grid place-items-center">
						<span
							class="text-[8px] font-bold tracking-[0.12em] text-[#526775] uppercase"
						>
							16 : 9
						</span>
					</div>

					<!-- Label -->
					<div
						class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2F4A]/80 via-[#0B2F4A]/30 to-transparent px-2.5 pb-2 pt-8"
					>
						<p
							class="text-[8px] leading-3 font-semibold text-white sm:text-[9px]"
						>
							{item}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>