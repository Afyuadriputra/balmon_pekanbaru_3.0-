export type DocumentCategory = 'regulasi' | 'layanan' | 'laporan';

export type OfficialSource = {
	label: string;
	publisher: string;
	url: string;
};

export type PublicDocument = {
	id: string;
	title: string;
	category: DocumentCategory;
	year: string;
	number?: string;
	description: string;
	source: OfficialSource;
	fileUrl?: string;
};

export type PpidInfo = {
	eyebrow: string;
	title: string;
	description: string;
	legalBasis: string;
	procedures: readonly { step: string; detail: string }[];
	rights: readonly string[];
	contact: { officer: string; email: string; phone: string; deskLocation: string };
	source: OfficialSource;
};
