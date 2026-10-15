<script lang="ts">
	// 01. DEPENDENCIES & TYPES
	import { Image as ImageIcon } from '@lucide/svelte';

	interface MediaPlaceholderProps {
		ratio: string;
		label?: string;
	}

	// 02. PROPS
	let { ratio, label = 'Media belum tersedia' }: MediaPlaceholderProps = $props();
</script>

<!-- 03. Placeholder graphic & ratio badge -->
<div
	class="flex size-full min-h-24 flex-col items-center justify-center gap-1.5 bg-[#EAF2F8] px-3 text-center"
>
	<ImageIcon size={23} strokeWidth={1.5} class="text-[#87A7BD]" aria-hidden="true" />

	<span class="text-xs font-medium text-[#486477]">
		{label}
	</span>

	<span class="text-[0.6875rem] text-[#648297]">
		{ratio}
	</span>
</div>
