<script lang="ts">
	import {
		ArrowRight,
		ArrowUpRight,
		AtSign,
		BookOpen,
		CircleHelp,
		Clock3,
		Mail,
		MapPinned,
		MessageCircle,
		Phone,
		TriangleAlert
	} from '@lucide/svelte';

	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import { reveal } from '$lib/actions/reveal';
	import type { ConnectData } from '../../data/07-connect';

	let { data }: { data: ConnectData['contact'] } = $props();
	let mapLoaded = $state(false);

	const icons = {
		'book-open': BookOpen,
		'circle-help': CircleHelp,
		'message-circle': MessageCircle,
		'triangle-alert': TriangleAlert
	} as const;
</script>

<div use:reveal class="min-w-0 space-y-3 sm:space-y-4">
	<!-- Actions -->
	<div class="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-4">
		{#each data.actions as action (action.label)}
			{@const Icon = icons[action.icon]}

			<Card.Root
				class="group min-w-0 overflow-hidden rounded-[18px] border-[#E1E9EE] bg-white py-0 shadow-none transition-[border-color,background-color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:bg-[#F7FAFC] active:scale-[0.99] motion-reduce:transition-none"
			>
				<a
					href={action.target.href}
					target={action.target.type === 'external' ? '_blank' : undefined}
					rel={action.target.type === 'external' ? 'noopener noreferrer' : undefined}
					class="flex min-h-[126px] min-w-0 flex-col justify-between p-4 focus-visible:ring-2 focus-visible:ring-[#1761A0]/25 focus-visible:outline-none focus-visible:ring-inset sm:min-h-[136px]"
				>
					<div class="flex items-start justify-between gap-3">
						<span
							class={[
								'grid size-9 shrink-0 place-items-center rounded-full',
								action.tone === 'danger'
									? 'bg-[#9B0010]/8 text-[#9B0010]'
									: 'bg-[#EAF3F8] text-[#1761A0]'
							]}
						>
							<Icon size={16} strokeWidth={1.7} />
						</span>

						<span
							class={[
								'grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-160',
								action.tone === 'danger'
									? 'bg-[#9B0010]/6 text-[#9B0010]'
									: 'bg-[#F2F6F8] text-[#1761A0] group-hover:bg-[#123F69] group-hover:text-white'
							]}
						>
							<ArrowRight
								size={12}
								class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
							/>
						</span>
					</div>

					<div class="min-w-0 pt-5">
						<h3
							class={[
								'text-[11px] leading-[1.15] font-semibold tracking-[-.02em] sm:text-[12px]',
								action.tone === 'danger' ? 'text-[#831522]' : 'text-[#17344A]'
							]}
						>
							{action.label}
						</h3>

						<p class="mt-1 line-clamp-2 text-[8px] leading-[1.45] text-[#546673] sm:text-[9px]">
							{action.description}
						</p>
					</div>
				</a>
			</Card.Root>
		{/each}
	</div>

	<!-- Contact grid -->
	<div class="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-[3fr_5fr_3fr] lg:gap-4">
		<!-- Address -->
		<Card.Root
			class="order-2 min-w-0 rounded-[18px] border-[#E1E9EE] bg-white py-0 shadow-none lg:order-1"
		>
			<Card.Content class="flex h-full min-h-[210px] flex-col p-5">
				<span class="grid size-9 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]">
					<MapPinned size={16} strokeWidth={1.7} />
				</span>

				<p class="mt-5 text-[8px] font-bold tracking-[.16em] text-[#1761A0] uppercase">
					{data.address.eyebrow}
				</p>

				<p class="mt-2 max-w-[250px] text-[10px] leading-[1.6] text-[#607482] sm:text-[11px]">
					{data.address.text}
				</p>

				<Button
					href={data.googleMapsTarget.href}
					target="_blank"
					rel="noopener noreferrer"
					variant="outline"
					class="group mt-auto min-h-11 w-fit rounded-full border-[#B8C9D4] px-3.5 text-[9px] font-semibold text-[#123F69] shadow-none hover:bg-[#F3F7F9]"
				>
					{data.address.directions}
					<ArrowRight
						size={12}
						class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
					/>
				</Button>
			</Card.Content>
		</Card.Root>

		<!-- Map -->
		<Card.Root
			class="relative order-1 min-h-[280px] min-w-0 overflow-hidden rounded-[20px] border-[#DCE7EE] bg-[#EAF1F5] py-0 shadow-none sm:col-span-2 lg:order-2 lg:col-span-1 lg:min-h-[300px] lg:rounded-[22px]"
		>
			{#if mapLoaded}
				<iframe
					src={data.googleMapsEmbedUrl}
					title={data.mapTitle}
					loading="lazy"
					referrerpolicy="no-referrer-when-downgrade"
					allowfullscreen
					class="absolute inset-0 size-full border-0"
				></iframe>
			{:else}
				<div class="absolute inset-0 grid place-items-center bg-[#EAF1F5] p-6">
					<div class="text-center">
						<span
							class="mx-auto grid size-14 place-items-center rounded-full bg-white text-[#0874D1] ring-1 ring-[#DCE7EE]"
						>
							<MapPinned size={22} strokeWidth={1.7} />
						</span>

						<h3 class="mt-4 text-[18px] font-semibold tracking-[-.035em] text-[#123F69]">
							Lokasi kantor
						</h3>

						<p class="mt-1 text-[10px] text-[#546673]">Pekanbaru, Riau</p>

						<Button
							onclick={() => (mapLoaded = true)}
							class="mt-5 min-h-11 h-11 rounded-full bg-[#123F69] px-4 text-[9px] font-semibold text-white shadow-none hover:bg-[#0B3154]"
						>
							{data.mapAction}
						</Button>
					</div>
				</div>
			{/if}

			<!-- Badge -->
			<div
				class="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-2"
			>
				<MapPinned size={11} class="text-[#1761A0]" />
				<span class="text-[8px] font-semibold text-[#17344A]">{data.mapBadge}</span>
			</div>

			<!-- Map link -->
			<a
				href={data.googleMapsTarget.href}
				target="_blank"
				rel="noopener noreferrer"
				class="group absolute right-3 bottom-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#123F69] px-3.5 text-[9px] font-semibold text-white transition-colors hover:bg-[#0B3154] focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
			>
				{data.openMapLabel}
				<ArrowUpRight
					size={12}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
				/>
			</a>
		</Card.Root>

		<!-- Contact -->
		<Card.Root class="order-3 min-w-0 rounded-[18px] border-[#E1E9EE] bg-white py-0 shadow-none">
			<Card.Content class="flex h-full min-h-[210px] flex-col p-5">
				<p class="text-[8px] font-bold tracking-[.16em] text-[#1761A0] uppercase">
					{data.contactHeading}
				</p>

				<div class="mt-4 space-y-2">
					<a href={data.phone.href} class="group flex min-h-11 items-center gap-3 py-1">
						<span
							class="grid size-8 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
						>
							<Phone size={13} />
						</span>
						<span class="text-[9px] font-medium text-[#607482] group-hover:text-[#1761A0]">
							{data.phone.label}
						</span>
					</a>

					<a href={data.email.href} class="group flex min-h-11 min-w-0 items-center gap-3 py-1">
						<span
							class="grid size-8 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
						>
							<Mail size={13} />
						</span>
						<span class="truncate text-[9px] font-medium text-[#607482] group-hover:text-[#1761A0]">
							{data.email.label}
						</span>
					</a>

					<a
						href={data.instagram.target.href}
						target="_blank"
						rel="noopener noreferrer"
						class="group flex min-h-11 min-w-0 items-center gap-3 py-1"
					>
						<span
							class="grid size-8 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
						>
							<AtSign size={13} />
						</span>
						<span class="truncate text-[9px] font-medium text-[#607482] group-hover:text-[#1761A0]">
							{data.instagram.label}
						</span>
					</a>
				</div>

				<Separator class="my-4 bg-[#E6EDF1]" />

				<div class="flex items-start gap-3">
					<span
						class="grid size-8 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
					>
						<Clock3 size={13} />
					</span>

					<p class="text-[9px] leading-[1.5] text-[#607482]">
						{data.hours.days}<br />
						{data.hours.time}
					</p>
				</div>
			</Card.Content>
		</Card.Root>
	</div>
</div>
