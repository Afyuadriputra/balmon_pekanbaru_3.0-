<script lang="ts">
	import type { UpdatesData } from '../../data/06-updates';
	import Organization from './Organization.svelte';
	import News from './News.svelte';

	let { data }: { data: UpdatesData } = $props();
</script>

<section
	id="organization-news"
	aria-labelledby="organization-title"
	class="relative overflow-hidden bg-[#F7FAFC] px-4 py-12 [contain-intrinsic-size:900px] [content-visibility:auto] sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-10 xl:py-20"
>
	<div
		class="mx-auto grid w-full max-w-[1680px] min-w-0 gap-8 lg:grid-cols-[minmax(300px,.618fr)_minmax(0,1fr)] lg:items-center lg:gap-10 xl:gap-12"
	>
		<!-- Organization -->
		<Organization data={data.organization} />

		<!-- Updates -->
		<div class="min-w-0">
			<News data={data.news} />
		</div>
	</div>
</section>
