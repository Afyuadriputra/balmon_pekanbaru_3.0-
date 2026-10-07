<script lang="ts">
	import type { RoleData } from '../../data/02-role';
	import MediaCard from './MediaCard.svelte';

	type Item = RoleData['monitoredObjects'][number];

	let {
		item,
		number,
		compact = false
	}: {
		item: Item;
		number: string;
		compact?: boolean;
	} = $props();
</script>

<MediaCard image={item.image} ratio={item.ratio} label={item.label} index={number}>
	<p
		class={[
			'line-clamp-2 max-w-[90%] font-semibold tracking-[-.02em] text-white',
			compact ? 'text-sm leading-tight sm:text-[15px]' : 'text-[15px] leading-tight sm:text-base'
		]}>
		{item.label}
	</p>
</MediaCard>