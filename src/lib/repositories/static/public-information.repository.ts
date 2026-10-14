import { assertStaticContract } from '$lib/contracts/validator';
import type { PublicDocumentDTO, DocumentCategoryDTO, PpidInfoDTO } from '$lib/contracts';
import type { PublicInformationReader } from '../interfaces';

import documentsData from '$lib/data/public_information/documents.json';
import ppidDataJson from '$lib/data/public_information/ppid.json';

export class StaticPublicInformationRepository implements PublicInformationReader {
	getDocumentsSync(category?: DocumentCategoryDTO): readonly PublicDocumentDTO[] {
		assertStaticContract(documentsData, 'public_information/documents.json');
		const docs = documentsData as readonly PublicDocumentDTO[];
		return category ? docs.filter((d) => d.category === category) : docs;
	}

	async getDocuments(category?: DocumentCategoryDTO): Promise<readonly PublicDocumentDTO[]> {
		return this.getDocumentsSync(category);
	}

	getDocumentByIdSync(id: string): PublicDocumentDTO | undefined {
		assertStaticContract(documentsData, 'public_information/documents.json');
		return (documentsData as readonly PublicDocumentDTO[]).find((d) => d.id === id);
	}

	async getDocumentById(id: string): Promise<PublicDocumentDTO | undefined> {
		return this.getDocumentByIdSync(id);
	}

	getPpidInfoSync(): PpidInfoDTO {
		assertStaticContract(ppidDataJson, 'public_information/ppid.json');
		return ppidDataJson as PpidInfoDTO;
	}

	async getPpidInfo(): Promise<PpidInfoDTO> {
		return this.getPpidInfoSync();
	}
}

export const staticPublicInformationRepository = new StaticPublicInformationRepository();
