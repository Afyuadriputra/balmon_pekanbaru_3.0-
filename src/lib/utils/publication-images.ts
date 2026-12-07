const LOCAL_PUBLICATION_IMAGES: Record<string, string> = {
	'https://postel.go.id/uploads/pages/20261006080955-GNSS_1.jpg':
		'/images/publications/news-gnss-2026.webp',
	'https://www.postel.go.id/uploads/pages/20240323114127-IMG_2745.JPG':
		'/images/publications/news-tertib-spektrum-2026.webp',
	'https://postel.go.id/uploads/pages/20240820111751-IWN07996.JPG':
		'/images/publications/news-jcc-2026.webp',
	'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRcoiMPyBLsL8N8QQ5ljbpyF5JJ0dpru09yndMlFR9pnrCMMqPlJ_zTe0&s=10':
		'/images/publications/news-kabalmon-pekanbaru-2026.webp',
	'https://postel.go.id/uploads/pages/20260807173032-DSC04990.JPG':
		'/images/publications/news-standar-layanan-2026.webp',
	'https://jdih.komdigi.go.id/storage/infografis/1706174712-Penggunaan_Spektrum_Frekuensi_Radio.png':
		'/images/publications/news-tertib-frekuensi-2026.webp',
	'https://www.postel.go.id/uploads/pages/20241217123938-p9.jpg':
		'/images/publications/news-pemusnahan-balmon-2024.webp',
	'https://www.postel.go.id/uploads/pages/20241009154629-k3.jpg':
		'/images/publications/news-k3-balmon-2024.webp'
};

/**
 * Returns a pre-optimized local WebP thumbnail path when available for known
 * external publication URLs, preserving dynamic/API-supplied URLs unchanged.
 */
export function resolvePublicationImageSrc(src: string): string {
	return LOCAL_PUBLICATION_IMAGES[src] ?? src;
}
