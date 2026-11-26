<script lang="ts">
	import { page } from '$app/state';
	import UnderMaintenance from '$lib/components/organisms/shell/UnderMaintenance.svelte';

	const is404 = $derived(page.status === 404);
</script>

<svelte:head>
	<title>
		{is404 ? 'Halaman Belum Tersedia' : 'Terjadi Kesalahan'} | Balmon Pekanbaru
	</title>

	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if is404}
	<UnderMaintenance
		variant="404"
		title="Ups, Halamannya Masih Menyelam."
		description="Halaman yang Anda cari belum tersedia atau masih dalam pengembangan. Silakan kembali ke Beranda atau gunakan navigasi untuk menemukan informasi lainnya."
	/>
{:else}
	<UnderMaintenance
		variant="error"
		title="Terjadi Kendala."
		description="Halaman ini belum dapat ditampilkan untuk sementara. Silakan kembali ke halaman sebelumnya atau kembali ke Beranda."
	/>
{/if}
