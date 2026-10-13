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
	getProfile(): InstitutionProfileDTO {
		return profileData as InstitutionProfileDTO;
	}

	getFunctions(): readonly OperationalFunctionDTO[] {
		return functionsData as readonly OperationalFunctionDTO[];
	}

	getLeaders(): readonly OrganizationLeaderDTO[] {
		return organizationData.leaders as readonly OrganizationLeaderDTO[];
	}

	getLegalBases(): readonly LegalBasisDTO[] {
		return legalBasesData as readonly LegalBasisDTO[];
	}
}

export const staticInstitutionRepository = new StaticInstitutionRepository();
