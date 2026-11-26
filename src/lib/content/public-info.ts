import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';
import {
	mapPublicDocumentToLegacy,
	mapPpidInfoToLegacy
} from '$lib/mappers/public-information.mapper';
import type {
	DocumentCategory,
	OfficialSource,
	PublicDocument,
	PpidInfo
} from '$lib/types/public-information';

export type { DocumentCategory, OfficialSource, PublicDocument, PpidInfo };

// Canonical modular JSON via Static Repository & Mappers
export const publicDocumentsData: readonly PublicDocument[] = staticPublicInformationRepository
	.getDocumentsSync()
	.map(mapPublicDocumentToLegacy);

export const ppidData: PpidInfo = mapPpidInfoToLegacy(
	staticPublicInformationRepository.getPpidInfoSync()
);

// 04. PUBLIC API — backward compatible
export const getPublicInformation = () => ({
	eyebrow: 'Informasi Publik',
	title: 'Transparansi & Keterbukaan Informasi',
	description:
		'Akses regulasi, standar layanan, laporan kinerja, dan sumber informasi resmi pemerintah.'
});

export const getDocuments = (category?: DocumentCategory): readonly PublicDocument[] =>
	category ? publicDocumentsData.filter((doc) => doc.category === category) : publicDocumentsData;

export const isDocumentCategory = (value: string | null): value is DocumentCategory =>
	value === 'regulasi' || value === 'layanan' || value === 'laporan';

export const getPpid = (): PpidInfo => ppidData;
