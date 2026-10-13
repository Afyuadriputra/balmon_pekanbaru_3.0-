import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';
import {
	mapPublicDocumentToLegacy,
	mapPpidInfoToLegacy
} from '$lib/mappers/public-information.mapper';

export type DocumentCategory = 'regulasi' | 'layanan' | 'laporan';

export type OfficialSource = {
	label: string;
	publisher: string;
	url: string;
};

export type PublicDocument = {
	id: string;
	title: string;
	category: DocumentCategory;
	year: string;
	number?: string;
	description: string;
	source: OfficialSource;
	fileUrl?: string;
};

export type PpidInfo = {
	eyebrow: string;
	title: string;
	description: string;
	legalBasis: string;
	procedures: readonly { step: string; detail: string }[];
	rights: readonly string[];
	contact: { officer: string; email: string; phone: string; deskLocation: string };
	source: OfficialSource;
};

// Canonical modular JSON via Static Repository & Mappers
export const publicDocumentsData: readonly PublicDocument[] =
	staticPublicInformationRepository.getDocumentsSync().map(mapPublicDocumentToLegacy);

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
