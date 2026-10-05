<script lang="ts">
	import {
		ArrowRight,
		MapPinned,
		RadioTower
	} from '@lucide/svelte';

	import type { HeroData } from '../../data/01-intro';
	import HeroMedia from './HeroMedia.svelte';

	let { data }: { data: HeroData } = $props();
</script>

<section
	id="hero"
	class="
		relative isolate
		-mt-[73px]
		min-h-svh
		overflow-hidden
		bg-[#F7FAFC]
		pt-[73px]
		xl:-mt-[87px]
		xl:h-svh
		xl:pt-[87px]
	"
	aria-labelledby="hero-title"
>
	<div
		class="
			mx-auto
			w-full
			max-w-[1680px]
			px-4 py-5
			sm:px-6 sm:py-6
			lg:h-full
			lg:px-8 lg:py-7
			xl:px-10
		"
	>
		<div
			class="
				grid w-full
				grid-cols-4
				gap-3
				sm:gap-4

				lg:h-full
				lg:grid-cols-12
				lg:grid-rows-[repeat(6,minmax(0,1fr))]
				lg:gap-4

				xl:gap-5
			"
		>
			<!-- 01 Headline -->
			<div
				class="
					col-span-4
					min-h-[340px]

					lg:col-span-5
					lg:row-span-3
					lg:col-start-1
					lg:row-start-1
					lg:min-h-0
				"
			>
				<div
					class="
						flex size-full
						flex-col
						justify-center
						py-6
						sm:py-8
						lg:pr-10
						xl:pr-14
					"
				>
					<!-- Eyebrow -->
					<div class="flex items-center gap-3">
						<span
							class="h-6 w-[3px] rounded-full bg-[#C7942F]"
							aria-hidden="true"
						></span>

						<RadioTower
							size={15}
							strokeWidth={1.8}
							class="shrink-0 text-[#174F82]"
						/>

						<p
							class="
								text-[9px]
								font-bold
								tracking-[0.14em]
								text-[#174F82]
								uppercase
								sm:text-[10px]
							"
						>
							{data.eyebrow}
						</p>
					</div>

					<!-- Title -->
					<h1
						id="hero-title"
						class="
							mt-5
							max-w-[620px]
							text-[clamp(2.7rem,12vw,4.6rem)]
							leading-[0.9]
							font-semibold
							tracking-[-0.07em]
							text-[#0B2F4A]

							lg:mt-6
							lg:text-[clamp(3rem,4vw,5.25rem)]
						"
					>
						{data.title}
					</h1>

					<!-- Description -->
					<p
						class="
							mt-5
							max-w-[500px]
							text-[12px]
							leading-[1.7]
							font-medium
							text-[#526977]
							sm:text-[13px]
							lg:max-w-[520px]
							lg:text-[14px]
						"
					>
						{data.description}
					</p>

					<!-- Actions -->
					<div
						class="
							mt-6
							flex
							flex-wrap
							items-center
							gap-3
						"
					>
						<a
							href={data.primaryAction.target.href}
							target={data.primaryAction.target.type === 'external'
								? '_blank'
								: undefined}
							rel={data.primaryAction.target.type === 'external'
								? 'noopener noreferrer'
								: undefined}
							download={data.primaryAction.target.type === 'file' &&
							data.primaryAction.target.download
								? true
								: undefined}
							data-sveltekit-preload-data="hover"
							class="
								group
								inline-flex min-h-11
								items-center gap-3
								rounded-[10px]
								bg-[#123F69]
								px-5
								text-[11px]
								font-semibold
								text-white
								transition-colors
								duration-200
								hover:bg-[#0B3154]
								focus-visible:outline-none
								focus-visible:ring-2
								focus-visible:ring-[#174F82]/30
								focus-visible:ring-offset-2
								sm:min-h-12
								sm:text-[12px]
							"
						>
							<span>{data.primaryAction.label}</span>

							<ArrowRight
								size={14}
								strokeWidth={1.8}
								class="transition-transform duration-200 group-hover:translate-x-0.5"
							/>
						</a>

						<a
							href={data.secondaryAction.target.href}
							target={data.secondaryAction.target.type === 'external'
								? '_blank'
								: undefined}
							rel={data.secondaryAction.target.type === 'external'
								? 'noopener noreferrer'
								: undefined}
							download={data.secondaryAction.target.type === 'file' &&
							data.secondaryAction.target.download
								? true
								: undefined}
							data-sveltekit-preload-data="hover"
							class="
								group
								inline-flex min-h-11
								items-center gap-3
								rounded-[10px]
								border border-[#C9D8E1]
								bg-white
								px-5
								text-[11px]
								font-semibold
								text-[#123F69]
								transition-colors
								duration-200
								hover:border-[#174F82]/50
								hover:bg-[#EEF5F8]
								focus-visible:outline-none
								focus-visible:ring-2
								focus-visible:ring-[#174F82]/25
								sm:min-h-12
								sm:text-[12px]
							"
						>
							<MapPinned
								size={14}
								strokeWidth={1.8}
							/>

							<span>{data.secondaryAction.label}</span>
						</a>
					</div>

					<!-- Identity -->
					<div
						class="
							mt-6
							flex items-center
							gap-3
							text-[9px]
							font-semibold
							text-[#687D8A]
							sm:text-[10px]
						"
					>
						<span
							class="h-px w-8 bg-[#C7942F]"
							aria-hidden="true"
						></span>

						<span>{data.identity}</span>
					</div>
				</div>
			</div>

			<!-- Slogan -->
			<div
				class="
					col-span-2
					min-h-[180px]

					lg:col-span-4
					lg:row-span-1
					lg:col-start-6
					lg:row-start-1
					lg:min-h-0
				"
			>
				<div
					class="
						flex size-full
						flex-col
						justify-between
						rounded-[18px]
						border border-[#DCE7EE]
						bg-white
						p-4
						sm:rounded-[20px]
						sm:p-5
						lg:rounded-[22px]
					"
				>
					<div class="flex items-center justify-between gap-4">
						<p
							class="
								text-[8px]
								font-bold
								tracking-[0.18em]
								text-[#1761A0]
								uppercase
							"
						>
							{data.slogan.eyebrow}
						</p>

						<span
							class="size-1.5 rounded-full bg-[#C7942F]"
							aria-hidden="true"
						></span>
					</div>

					<p
						class="
							max-w-[360px]
							text-[clamp(1.25rem,4vw,2rem)]
							leading-[1]
							font-semibold
							tracking-[-0.045em]
							text-[#102F46]
						"
					>
						{data.slogan.text}
					</p>
				</div>
			</div>

			<!-- 03 Portrait -->
			<div
				class="
					col-span-2
					min-h-[180px]

					lg:col-span-3
					lg:row-span-3
					lg:col-start-10
					lg:row-start-1
					lg:min-h-0
				"
			>
				<HeroMedia slot={data.media.portrait03} />
			</div>

			<!-- 02 Photo -->
			<div
				class="
					col-span-4
					aspect-video

					lg:col-span-4
					lg:row-span-2
					lg:col-start-6
					lg:row-start-2
					lg:aspect-auto
					lg:min-h-0
				"
			>
				<HeroMedia
					slot={data.media.photo02}
					priority
				/>
			</div>

			<!-- 04 Photo -->
			<div
				class="
					col-span-4
					aspect-[4/3]

					lg:col-span-5
					lg:row-span-3
					lg:col-start-1
					lg:row-start-4
					lg:aspect-auto
					lg:min-h-0
				"
			>
				<HeroMedia slot={data.media.photo04} />
			</div>

			<!-- 05 Photo -->
			<div
				class="
					col-span-4
					aspect-video

					lg:col-span-7
					lg:row-span-3
					lg:col-start-6
					lg:row-start-4
					lg:aspect-auto
					lg:min-h-0
				"
			>
				<HeroMedia slot={data.media.photo05} />
			</div>
		</div>
	</div>
</section>