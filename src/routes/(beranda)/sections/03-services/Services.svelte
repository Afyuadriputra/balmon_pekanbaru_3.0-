<script lang="ts">
	import type { ServicesData } from '../../data/03-services';
	import ServiceCard from './ServiceCard.svelte';

	let { data }: { data: ServicesData['services']['items'] } = $props();
</script>

<div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
	{#each data as service, index}
		<div class={index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}>
			<ServiceCard {service} />
		</div>
	{/each}
</div>