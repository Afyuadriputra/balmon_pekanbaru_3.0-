<script lang="ts">
	import type { PageProps } from './$types';
	import { BookOpen, RadioTower, ShieldCheck, TriangleAlert, Waves } from '@lucide/svelte';

	let { data }: PageProps = $props();
	const topics = $derived(data.topics);

	const icons = {
		waves: Waves,
		'triangle-alert': TriangleAlert,
		'radio-tower': RadioTower,
		'shield-check': ShieldCheck
	} as const;
</script>

<svelte:head>
	<title>Edukasi Spektrum Frekuensi Radio | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Materi edukasi dan literasi publik mengenai pemanfaatan spektrum frekuensi radio yang legal, tertib, dan aman di Provinsi Riau."
	/>
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<header class="border-b border-[#E3EBF0] pb-8 sm:pb-10">
			<div class="flex items-center gap-2.5">
				<span class="h-4 w-1 rounded-full bg-[#C7942F]" aria-hidden="true"></span>
				<p class="text-[10px] font-bold tracking-[.16em] text-[#174F82] uppercase sm:text-[11px]">
					LITERASI PUBLIK
				</p>
			</div>

			<h1
				class="mt-3 text-[clamp(1.85rem,4vw,2.85rem)] leading-[1.1] font-semibold tracking-[-.04em] text-[#102F46]"
			>
				Edukasi Spektrum Frekuensi Radio
			</h1>

			<p class="mt-3 max-w-[760px] text-[13px] leading-[1.7] text-[#526977] sm:text-[14px]">
				Mengenal fungsi gelombang elektromagnetik, menjaga keselamatan bersama, dan memahami regulasi perizinan perangkat telekomunikasi nirkabel.
			</p>
		</header>

		<!-- Topics List -->
		<div class="mt-10 space-y-8 sm:mt-12 sm:space-y-10">
			{#each topics as topic}
				{@const Icon = icons[topic.icon as keyof typeof icons] ?? BookOpen}
				<article class="rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-8 lg:p-10">
					<div class="flex items-center gap-3">
						<span class="grid size-10 place-items-center rounded-xl bg-[#EDF4F8] text-[#174F82]">
							<Icon size={20} strokeWidth={1.8} />
						</span>
						<h2 class="text-[18px] font-semibold text-[#102F46] sm:text-[22px]">
							{topic.title}
						</h2>
					</div>

					<p class="mt-4 text-[13.5px] font-medium leading-[1.7] text-[#174F82]">
						{topic.summary}
					</p>

					<div class="mt-4 space-y-3.5 border-t border-[#F0F4F7] pt-4 text-[13px] leading-[1.75] text-[#415763] sm:text-[14px]">
						{#each topic.content as p}
							<p>{p}</p>
						{/each}
					</div>
				</article>
			{/each}
		</div>
	</div>
</div>
