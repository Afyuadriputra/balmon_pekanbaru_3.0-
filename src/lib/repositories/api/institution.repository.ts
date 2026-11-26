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

const profileSchema = institutionSchema.properties.profile;

export class ApiInstitutionRepository implements InstitutionReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getProfile(): Promise<InstitutionProfileDTO> {
		const data = await this.client.get<unknown>('/institution');
		assertValidContract<LegacyInstitutionProfile>(
			data,
			{ anyOf: [profileSchema, institutionSchema.$defs.legacyProfile] },
			'Institution profile response'
		);
		const profile = {
			...data,
			eyebrow: data.eyebrow ?? 'Profil',
			quote: data.quote ? { ...data.quote, eyebrow: data.quote.eyebrow ?? '' } : undefined
		};
		assertValidContract<InstitutionProfileDTO>(profile, profileSchema, 'InstitutionProfileDTO');
		return profile;
	}

	async getFunctions(): Promise<readonly OperationalFunctionDTO[]> {
		const data = await this.client.get<readonly OperationalFunctionDTO[]>('/institution/functions');

		assertValidContract<readonly OperationalFunctionDTO[]>(
			data,
			institutionSchema.properties.functions,
			'OperationalFunctionDTO[]'
		);

		return data;
	}

	async getLeaders(): Promise<readonly OrganizationLeaderDTO[]> {
		const data = await this.client.get<readonly OrganizationLeaderDTO[]>('/institution/leaders');

		assertValidContract<readonly OrganizationLeaderDTO[]>(
			data,
			institutionSchema.properties.organization.properties.leaders,
			'OrganizationLeaderDTO[]'
		);

		return data;
	}

	async getLegalBases(): Promise<readonly LegalBasisDTO[]> {
		const data = await this.client.get<unknown>('/institution/legal-bases');
		assertValidContract<readonly LegalBasisDTO[]>(
			data,
			institutionSchema.properties.legalBases,
			'LegalBasisDTO[]'
		);
		return data;
	}
}

type LegacyInstitutionProfile = Omit<InstitutionProfileDTO, 'eyebrow' | 'quote'> & {
	readonly eyebrow?: string;
	readonly quote?: Omit<NonNullable<InstitutionProfileDTO['quote']>, 'eyebrow'> & {
		readonly eyebrow?: string;
	};
};
