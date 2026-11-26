import type { PublicDocumentDTO, PpidInfoDTO } from '$lib/contracts';
import type { PublicDocument, PpidInfo } from '$lib/types/public-information';

export function mapPublicDocumentToLegacy(dto: PublicDocumentDTO): PublicDocument {
	return {
		id: dto.id,
		title: dto.title,
		category: dto.category,
		year: dto.year,
		number: dto.number,
		description: dto.description,
		source: {
			label: dto.source.label,
			publisher: dto.source.publisher,
			url: dto.source.url
		},
		fileUrl: dto.fileUrl
	};
}

export function mapPpidInfoToLegacy(dto: PpidInfoDTO): PpidInfo {
	return {
		eyebrow: dto.eyebrow,
		title: dto.title,
		description: dto.description,
		legalBasis: dto.legalBasis,
		procedures: dto.procedures.map((p) => ({ step: p.step, detail: p.detail })),
		rights: [...dto.rights],
		contact: {
			officer: dto.contact.officer,
			email: dto.contact.email,
			phone: dto.contact.phone,
			deskLocation: dto.contact.deskLocation
		},
		source: {
			label: dto.source.label,
			publisher: dto.source.publisher,
			url: dto.source.url
		}
	};
}
