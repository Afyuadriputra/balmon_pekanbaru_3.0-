/**
 * Institution Domain DTO Contracts
 */

export type LegalBasisCategoryDTO = 'uu' | 'pp_perpres' | 'permen' | 'perdirjen' | 'lainnya';

export interface OperationalFunctionDTO {
	readonly code: string;
	readonly title: string;
	readonly description: string;
	readonly icon?: string;
	readonly metric?: string;
}

export interface OrganizationLeaderDTO {
	readonly id?: string;
	readonly name: string;
	readonly role: string;
	readonly grade: string;
	readonly isLead?: boolean;
	readonly photoUrl?: string | null;
	readonly photoAlt?: string;
}

export interface LegalBasisDTO {
	readonly id: string;
	readonly title: string;
	readonly category?: LegalBasisCategoryDTO;
	readonly number?: string;
	readonly year?: number;
	readonly documentId?: string;
	readonly isOperationalBasis?: boolean;
}

export interface InstitutionProfileDTO {
	readonly eyebrow: string;
	readonly name: string;
	readonly parentAgency: string;
	readonly about: string;
	readonly vision: string;
	readonly missions: readonly string[];
	readonly quote?: {
		readonly eyebrow: string;
		readonly text: string;
		readonly accent: string;
		readonly source: string;
	};
}