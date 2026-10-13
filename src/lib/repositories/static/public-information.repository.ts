import type {
	PublicDocumentDTO,
	DocumentCategoryDTO,
	PpidInfoDTO
} from '$lib/contracts';
import type { PublicInformationReader } from '../interfaces';

import documentsData from '$lib/data/public_information/documents.json';
import ppidDataJson from '$lib/data/public_information/ppid.json';

export class StaticPublicInformationRepository implements PublicInformationReader {
	getDocuments(category?: DocumentCategoryDTO): readonly PublicDocumentDTO[] {
		const docs = documentsData as readonly PublicDocumentDTO[];
		return category ? docs.filter((d) => d.category === category) : docs;
	}

	getDocumentById(id: string): PublicDocumentDTO | undefined {
		return (documentsData as readonly PublicDocumentDTO[]).find((d) => d.id === id);
	}

	getPpidInfo(): PpidInfoDTO {
		return ppidDataJson as PpidInfoDTO;
	}
}

export const staticPublicInformationRepository = new StaticPublicInformationRepository();
