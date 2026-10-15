<script lang="ts">
	// 01. DEPENDENCIES & TYPES
	interface EyebrowProps {
		text: string;
		class?: string;
	}

	// 02. PROPS
	let { text, class: className = '' }: EyebrowProps = $props();
</script>

<div class="flex min-w-0 items-center gap-2.5 {className}">
	<span class="h-3.5 w-[3px] shrink-0 rounded-full bg-[#006FB4]" aria-hidden="true"></span>

	<p class="text-[0.6875rem] leading-snug font-semibold tracking-[.025em] text-[#006FB4] sm:text-xs">
		{text}
	</p>
</div>
