import type {
	InstitutionProfileDTO,
	OperationalFunctionDTO,
	OrganizationLeaderDTO,
	LegalBasisDTO
} from '$lib/contracts';
import type { InstitutionReader } from '../interfaces';

import profileData from '$lib/data/institution/profile.json';
import functionsData from '$lib/data/institution/functions.json';
import organizationData from '$lib/data/institution/organization.json';
import legalBasesData from '$lib/data/institution/legal-bases.json';

export class StaticInstitutionRepository implements InstitutionReader {
	getProfileSync(): InstitutionProfileDTO {
		return profileData as InstitutionProfileDTO;
	}

	async getProfile(): Promise<InstitutionProfileDTO> {
		return this.getProfileSync();
	}

	getFunctionsSync(): readonly OperationalFunctionDTO[] {
		return functionsData as readonly OperationalFunctionDTO[];
	}

	async getFunctions(): Promise<readonly OperationalFunctionDTO[]> {
		return this.getFunctionsSync();
	}

	getLeadersSync(): readonly OrganizationLeaderDTO[] {
		return organizationData.leaders as readonly OrganizationLeaderDTO[];
	}

	async getLeaders(): Promise<readonly OrganizationLeaderDTO[]> {
		return this.getLeadersSync();
	}

	getLegalBasesSync(): readonly LegalBasisDTO[] {
		return legalBasesData as readonly LegalBasisDTO[];
	}

	async getLegalBases(): Promise<readonly LegalBasisDTO[]> {
		return this.getLegalBasesSync();
	}
}

export const staticInstitutionRepository = new StaticInstitutionRepository();
