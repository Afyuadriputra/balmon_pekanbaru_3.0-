/**
 * Public Information Domain DTO Contracts
 */

export type DocumentCategoryDTO = 'regulasi' | 'layanan' | 'laporan';

export interface DocumentSourceDTO {
	readonly label: string;
	readonly publisher: string;
	readonly url: string;
}

export interface PublicDocumentDTO {
	readonly id: string;
	readonly title: string;
	readonly category: DocumentCategoryDTO;
	readonly year: string;
	readonly number?: string;
	readonly description: string;
	readonly source: DocumentSourceDTO;
	readonly fileUrl?: string;
}

export interface PpidProcedureDTO {
	readonly step: string;
	readonly detail: string;
}

export interface PpidContactDTO {
	readonly officer: string;
	readonly email: string;
	readonly phone: string;
	readonly deskLocation: string;
}

export interface PpidInfoDTO {
	readonly eyebrow: string;
	readonly title: string;
	readonly description: string;
	readonly legalBasis: string;
	readonly procedures: readonly PpidProcedureDTO[];
	readonly rights: readonly string[];
	readonly contact: PpidContactDTO;
	readonly source: DocumentSourceDTO;
}
