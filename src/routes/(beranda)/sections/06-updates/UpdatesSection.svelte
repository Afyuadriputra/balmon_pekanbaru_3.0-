<script lang="ts">
	// 01. PROPS & TYPE CONTRACT
	import type { UpdatesData } from '../../data/06-updates';
	import Organization from './Organization.svelte';
	import News from './News.svelte';
	let { data }: { data: UpdatesData } = $props();
</script>

<!-- 02. SECTION SHELL (kanvas putih rel 1280px; content-visibility diatur di src/app.css #organization-news) -->
<section id="organization-news" aria-labelledby="organization-title" class="overflow-x-clip border-y border-border-subtle bg-background px-4 py-12 text-primary-navy sm:px-6 sm:py-16 lg:px-8 lg:py-20">
	<div class="mx-auto w-full max-w-[1280px] min-w-0 space-y-10 sm:space-y-12">
		<Organization data={data.organization} />
		<News data={data.news} />
	</div>
</section>