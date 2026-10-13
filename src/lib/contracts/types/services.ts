/**
 * Services Domain DTO Contracts
 */

export type ServicePortalCategory =
	| 'panduan'
	| 'perizinan'
	| 'pembayaran'
	| 'pengaduan'
	| 'nelayan';

export interface PortalItemDTO {
	readonly id: string;
	readonly title: string;
	readonly category: ServicePortalCategory;
	readonly url: string;
	readonly sourceUrl: string;
}

export interface ServiceItemDTO {
	readonly id: string;
	readonly slug: string;
	readonly title: string;
	readonly summary: string;
	readonly description: string;
	readonly icon: string;
	readonly featured: boolean;
	readonly homeOrder: number;
	readonly active: boolean;
	readonly requirements?: readonly string[];
	readonly steps?: readonly string[];
	readonly officialUrl?: string;
}

export interface ComplaintStepDTO {
	readonly title: string;
	readonly detail: string;
}

export interface ComplaintChannelsDTO {
	readonly phone: string;
	readonly email: string;
	readonly office: string;
	readonly onlinePortal: string;
}

export interface ComplaintInfoDTO {
	readonly eyebrow: string;
	readonly title: string;
	readonly description: string;
	readonly actionLabel: string;
	readonly requiredInformation: readonly string[];
	readonly steps: readonly ComplaintStepDTO[];
	readonly channels: ComplaintChannelsDTO;
}

export interface FaqItemDTO {
	readonly question: string;
	readonly answer: string;
}
