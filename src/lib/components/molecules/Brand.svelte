<script lang="ts">
	import komdigiLogo from '$lib/assets/branding/komdigi-logo.svg';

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
	title="Beranda"
	class={[
		'group flex min-h-11 min-w-0 items-center gap-3 rounded-lg',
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
			compact ? 'size-9' : 'size-11',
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

	<span class="min-w-0">
		<span
			class={[
				'block text-[0.6875rem] font-bold tracking-[.16em] uppercase transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
				heroMode
					? 'inline-block w-fit rounded bg-[#032445]/85 px-1.5 py-0.5 text-[#9BE4FF]'
					: 'text-komdigi-link'
			]}
		>
			KOMDIGI
		</span>

		{#if compact}
			<div
				class={[
					'max-w-[180px] leading-[1.15] transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
					heroMode ? 'text-white' : 'text-[#17344A]'
				]}
			>
				<span class="block text-xs font-semibold tracking-[-0.01em]">
					Balai Monitor Spektrum Frekuensi Radio
				</span>

				<span
					class={[
						'mt-0.5 block text-xs font-medium tracking-[0.01em] transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
						heroMode ? 'text-white/70' : 'text-[#607482]'
					]}
				>
					Kelas I Pekanbaru
				</span>
			</div>
		{:else}
			<span
				class={[
					'mt-1 block text-xs leading-[1.35] font-semibold tracking-[-.015em] transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
					heroMode ? 'text-white' : 'text-[#17344A]'
				]}
			>
				Balai Monitor Spektrum Frekuensi Radio

				<span
					class={[
						'block transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
						heroMode ? 'text-white/70' : 'text-[#607482]'
					]}
				>
					Kelas I Pekanbaru
				</span>
			</span>
		{/if}
	</span>
</a>
