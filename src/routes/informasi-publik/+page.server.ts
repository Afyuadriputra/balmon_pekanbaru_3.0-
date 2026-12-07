import { getPublicInformationRepository } from '$lib/repositories';
import { mapPublicDocumentToLegacy } from '$lib/mappers/public-information.mapper';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async ({ fetch }) => {
	const repo = getPublicInformationRepository({ fetch });
	const docDtos = await repo.getDocuments();

	return {
		info: {
			eyebrow: 'Informasi Publik',
			title: 'Transparansi & Keterbukaan Informasi',
			description:
				'Akses regulasi, standar layanan, laporan kinerja, dan sumber informasi resmi pemerintah.'
		},
		documents: docDtos.map(mapPublicDocumentToLegacy)
	};
};
