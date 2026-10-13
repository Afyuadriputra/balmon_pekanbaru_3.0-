/**
 * Institution Domain DTO Contracts
 */

export interface OperationalFunctionDTO {
	readonly code: string;
	readonly title: string;
	readonly description: string;
	readonly icon?: string;
	readonly metric?: string;
}

export interface OrganizationLeaderDTO {
	readonly name: string;
	readonly role: string;
	readonly grade: string;
}

export interface LegalBasisDTO {
	readonly id: string;
	readonly title: string;
	readonly number?: string;
	readonly year?: number;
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
