/**
 * API Public Information Repository for Balmon Pekanbaru
 * Consumes /documents, /documents/{id}, /ppid
 * Validates against public information domain contract.
 */

import type { PublicDocumentDTO, DocumentCategoryDTO, PpidInfoDTO } from '$lib/contracts';
import type { PublicInformationReader } from '../interfaces';
import { ApiClient, NotFoundError } from '$lib/api/client';
import { assertValidContract } from '$lib/contracts/validator';
import publicInfoSchema from '$lib/contracts/schemas/public-information.schema.json';

const documentItemSchema = publicInfoSchema.properties.documents.items;
const ppidSchema = publicInfoSchema.properties.ppid;

export class ApiPublicInformationRepository implements PublicInformationReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getDocuments(category?: DocumentCategoryDTO): Promise<readonly PublicDocumentDTO[]> {
		const data = await this.client.get<readonly PublicDocumentDTO[]>('/documents', {
			params: { category }
		});

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'PublicDocumentDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<PublicDocumentDTO>(
				data[i],
				documentItemSchema,
				`PublicDocumentDTO[${i}]`
			);
		}

		return data;
	}

	async getDocumentById(id: string): Promise<PublicDocumentDTO | undefined> {
		try {
			const data = await this.client.get<PublicDocumentDTO>(`/documents/${encodeURIComponent(id)}`);
			assertValidContract<PublicDocumentDTO>(data, documentItemSchema, `PublicDocumentDTO(${id})`);
			return data;
		} catch (err: unknown) {
			if (err instanceof NotFoundError) {
				return undefined;
			}
			throw err;
		}
	}

	async getPpidInfo(): Promise<PpidInfoDTO> {
		const data = await this.client.get<PpidInfoDTO>('/ppid');
		assertValidContract<PpidInfoDTO>(data, ppidSchema, 'PpidInfoDTO');
		return data;
	}
}
