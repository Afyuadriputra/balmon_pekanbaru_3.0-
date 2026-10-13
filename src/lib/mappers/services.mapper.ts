import type {
	ServiceItemDTO,
	PortalItemDTO,
	FaqItemDTO,
	ComplaintInfoDTO
} from '$lib/contracts';
import type {
	ServiceItem,
	OfficialServiceLink,
	ComplaintInfo,
	ServiceFaqItem
} from '$lib/content/services';

export function mapPortalItemToLegacy(dto: PortalItemDTO): OfficialServiceLink {
	return {
		id: dto.id,
		title: dto.title,
		category: dto.category,
		url: dto.url,
		sourceUrl: dto.sourceUrl
	};
}

export function mapServiceItemToLegacy(dto: ServiceItemDTO): ServiceItem {
	return {
		id: dto.id,
		slug: dto.slug,
		title: dto.title,
		summary: dto.summary,
		description: dto.description,
		icon: dto.icon,
		featured: dto.featured,
		homeOrder: dto.homeOrder,
		active: dto.active,
		requirements: dto.requirements,
		steps: dto.steps,
		officialUrl: dto.officialUrl
	};
}

export function mapComplaintInfoToLegacy(dto: ComplaintInfoDTO): ComplaintInfo {
	return {
		eyebrow: dto.eyebrow,
		title: dto.title,
		description: dto.description,
		actionLabel: dto.actionLabel,
		requiredInformation: dto.requiredInformation,
		steps: dto.steps,
		channels: {
			phone: dto.channels.phone,
			email: dto.channels.email,
			office: dto.channels.office,
			onlinePortal: dto.channels.onlinePortal
		}
	};
}

export function mapFaqItemToLegacy(dto: FaqItemDTO): ServiceFaqItem {
	return {
		question: dto.question,
		answer: dto.answer
	};
}
