<script lang="ts">
	interface EyebrowProps {
		text: string;
		class?: string;
	}

	let { text, class: className = '' }: EyebrowProps = $props();
</script>

<div class="flex min-w-0 items-center gap-2.5 {className}">
	<span class="h-3.5 w-[3px] shrink-0 rounded-full bg-komdigi-blue" aria-hidden="true"></span>

	<p
		class="text-[0.6875rem] leading-snug font-semibold tracking-[.025em] text-komdigi-blue sm:text-xs"
	>
		{text}
	</p>
</div>
