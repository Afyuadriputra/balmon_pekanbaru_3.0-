<script lang="ts">
	import komdigiLogo from '$lib/assets/branding/komdigi-logo.svg';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';

	let {
		compact = false,
		heroMode = false
	}: {
		compact?: boolean;
		heroMode?: boolean;
	} = $props();
</script>

<a
	href="/"
	title={INSTITUTION_IDENTITY.officialName}
	aria-label={INSTITUTION_IDENTITY.accessibleBrandLabel}
	class={[
		'group flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg py-0.5 sm:gap-3',
		'focus-visible:ring-2 focus-visible:outline-none',
		heroMode ? 'focus-visible:ring-white/35' : 'focus-visible:ring-[#1761A0]/25'
	]}
>
	<img
		src={komdigiLogo}
		alt=""
		width="48"
		height="48"
		class={[
			'shrink-0 object-contain transition-transform duration-150',
			compact ? 'size-9 sm:size-10' : 'size-11',
			'group-active:scale-[.98]'
		]}
	/>

	<span
		aria-hidden="true"
		class={[
			'h-8 w-px shrink-0 transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
			heroMode ? 'bg-white/25' : 'bg-border-subtle'
		]}
	></span>

	<!-- Single visual hierarchy across all viewports; aria-hidden prevents duplicate reading alongside <a aria-label> -->
	<span class="min-w-0 flex-1" aria-hidden="true">
		<span
			class={[
				'block text-[0.6875rem] leading-none font-bold tracking-[.14em] uppercase transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
				heroMode
					? 'inline-block w-fit rounded bg-[#032445]/85 px-1.5 py-0.5 text-[#9BE4FF]'
					: 'text-komdigi-link'
			]}
		>
			{INSTITUTION_IDENTITY.ministryShortName}
		</span>

		<span
			class={[
				'mt-1 block text-xs leading-[1.25] font-semibold tracking-[-0.015em] text-pretty break-words transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none sm:text-[0.8125rem] xl:text-xs xl:leading-[1.28]',
				heroMode ? 'text-white' : 'text-[#17344A]'
			]}
		>
			{INSTITUTION_IDENTITY.officialNameMain}
			<span
				class={[
					'mt-0.5 block font-medium transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
					heroMode ? 'text-white/80' : 'text-[#526977]'
				]}
			>
				{INSTITUTION_IDENTITY.classificationLocation}
			</span>
		</span>
	</span>
</a>
