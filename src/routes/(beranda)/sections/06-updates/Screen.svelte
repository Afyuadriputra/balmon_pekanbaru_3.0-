<script lang="ts">
	import type { UpdatesData } from '../../data/06-updates';
	import News from './News.svelte';
	import Organization from './Organization.svelte';

	let { data }: { data: UpdatesData } = $props();
</script>

<section
	id="organization-news"
	class="flex min-h-[100svh] items-center overflow-hidden bg-[#F7FAFC] px-4 py-7 sm:px-6 sm:py-9 lg:px-10 lg:py-10 [content-visibility:auto] [contain-intrinsic-size:100svh]"
	aria-labelledby="organization-title"
>
	<div
		class="mx-auto grid w-full max-w-[1280px] items-center gap-7 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10 xl:grid-cols-[0.7fr_1.3fr] xl:gap-12"
	>
		<!-- =================================================
			LEFT — ORGANIZATION
		================================================= -->
		<div>
			<Organization data={data.organization} />
		</div>

		<!-- =================================================
			RIGHT — VIDEO + NEWS
		================================================= -->
		<div class="min-w-0">
			<News data={data.news} />
		</div>
	</div>
</section>
