<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
</script>

<div
	class="flex min-h-[54px] items-center justify-between gap-4 rounded-[14px] bg-[#071B2C] px-4 py-2.5 sm:px-5"
>
	<div class="min-w-0">
		<p class="text-[8px] font-bold tracking-[0.14em] text-[#62C9F4] uppercase">
			Balmon Pekanbaru
		</p>

		<h3
			class="mt-0.5 truncate text-[11px] font-semibold tracking-[-0.015em] text-white sm:text-[12px]"
		>
			Spektrum tertib, komunikasi lebih andal.
		</h3>
	</div>

	<a
		href="/layanan"
		class="group inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg bg-white px-3.5 text-[9px] font-bold text-[#174F82] transition hover:bg-[#EAF4F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
	>
		<span>Jelajahi Layanan</span>

		<ArrowRight
			size={12}
			strokeWidth={1.8}
			class="transition-transform group-hover:translate-x-0.5"
		/>
	</a>
</div>