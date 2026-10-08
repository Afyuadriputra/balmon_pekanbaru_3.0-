<script lang="ts">
	// 01. DEPENDENCIES & TYPES
	import MediaPlaceholder from './MediaPlaceholder.svelte';

	interface MediaCardProps {
		ratio: string;
		label?: string;
	}

	// 02. PROPS
	let { ratio, label = 'Media belum tersedia' }: MediaCardProps = $props();
</script>

<!-- Delegate to canonical MediaPlaceholder component to avoid duplicate markup -->
<MediaPlaceholder {ratio} {label} />
