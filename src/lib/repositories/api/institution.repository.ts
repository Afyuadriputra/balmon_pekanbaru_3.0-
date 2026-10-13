/**
 * API Institution Repository for Balmon Pekanbaru
 * Consumes /institution, /institution/functions, /institution/leaders
 * Validates against institution domain contract.
 */

import type {
	InstitutionProfileDTO,
	OperationalFunctionDTO,
	OrganizationLeaderDTO,
	LegalBasisDTO
} from '$lib/contracts';
import type { InstitutionReader } from '../interfaces';
import { ApiClient } from '$lib/api/client';
import { assertValidContract } from '$lib/contracts/validator';
import institutionSchema from '$lib/contracts/schemas/institution.schema.json';
import fallbackLegalBases from '$lib/data/institution/legal-bases.json';

const profileSchema = institutionSchema.properties.profile;
const functionItemSchema = institutionSchema.properties.functions.items;
const leaderItemSchema = institutionSchema.properties.organization.properties.leaders.items;

export class ApiInstitutionRepository implements InstitutionReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getProfile(): Promise<InstitutionProfileDTO> {
		const data = await this.client.get<InstitutionProfileDTO>('/institution');
		assertValidContract<InstitutionProfileDTO>(data, profileSchema, 'InstitutionProfileDTO');
		return data;
	}

	async getFunctions(): Promise<readonly OperationalFunctionDTO[]> {
		const data = await this.client.get<readonly OperationalFunctionDTO[]>('/institution/functions');

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'OperationalFunctionDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<OperationalFunctionDTO>(
				data[i],
				functionItemSchema,
				`OperationalFunctionDTO[${i}]`
			);
		}

		return data;
	}

	async getLeaders(): Promise<readonly OrganizationLeaderDTO[]> {
		const data = await this.client.get<readonly OrganizationLeaderDTO[]>('/institution/leaders');

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'OrganizationLeaderDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<OrganizationLeaderDTO>(
				data[i],
				leaderItemSchema,
				`OrganizationLeaderDTO[${i}]`
			);
		}

		return data;
	}

	async getLegalBases(): Promise<readonly LegalBasisDTO[]> {
		try {
			const data = await this.client.get<readonly LegalBasisDTO[]>('/institution/legal-bases');
			return data;
		} catch {
			return fallbackLegalBases as readonly LegalBasisDTO[];
		}
	}
}
