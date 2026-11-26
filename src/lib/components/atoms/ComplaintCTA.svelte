<script lang="ts">
	import { TriangleAlert } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';

	let { compact = false }: { compact?: boolean } = $props();
</script>

<Button
	href="/layanan/pengaduan-gangguan"
	class="h-11 shrink-0 rounded-[10px] bg-alert-red px-4 text-[0.6875rem] font-semibold text-white shadow-none transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] hover:bg-[#82000D] focus-visible:ring-[#9B0010]/25 motion-reduce:transition-none"
>
	<TriangleAlert size={15} strokeWidth={1.8} />
	<span class={compact ? '2xl:hidden' : 'hidden'}>Pengaduan</span>
	<span class={compact ? 'hidden 2xl:inline' : ''}>Pengaduan Gangguan</span>
</Button>
