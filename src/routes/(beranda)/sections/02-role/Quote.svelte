<script lang="ts">
	import type { RoleData } from '../../data/02-role';
	import Eyebrow from './Eyebrow.svelte';

	let { data }: { data: RoleData['quote'] } = $props();
</script>

<figure class="mx-auto flex min-h-[130px] w-full max-w-[900px] flex-col items-center py-8 text-center sm:py-10 lg:py-12">
	<Eyebrow text={data.eyebrow} class="justify-center" />

	<blockquote
		class="mt-4 text-[clamp(1.35rem,3.5vw,2.25rem)] leading-[1.08] font-semibold tracking-[-.035em] text-balance text-[#102F46]">
		&ldquo;{data.text}&rdquo;
	</blockquote>

	<figcaption class="mt-3 text-xs font-medium text-[#607482] sm:text-[13px]">{data.accent}</figcaption>
</figure>