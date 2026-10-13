import type {
	ServiceItemDTO,
	PortalItemDTO,
	ServicePortalCategory,
	FaqItemDTO,
	ComplaintInfoDTO
} from '$lib/contracts';
import type { ServicesReader } from '../interfaces';

import catalogData from '$lib/data/services/catalog.json';
import portalsData from '$lib/data/services/portals.json';
import faqsData from '$lib/data/services/faqs.json';
import complaintDataJson from '$lib/data/services/complaint.json';

export class StaticServicesRepository implements ServicesReader {
	getCatalog(): readonly ServiceItemDTO[] {
		return catalogData as readonly ServiceItemDTO[];
	}

	getServiceBySlug(slug: string): ServiceItemDTO | undefined {
		return (catalogData as readonly ServiceItemDTO[]).find((item) => item.slug === slug);
	}

	getPortals(category?: ServicePortalCategory): readonly PortalItemDTO[] {
		const portals = portalsData as readonly PortalItemDTO[];
		return category ? portals.filter((p) => p.category === category) : portals;
	}

	getFaqs(): readonly FaqItemDTO[] {
		return faqsData as readonly FaqItemDTO[];
	}

	getComplaintInfo(): ComplaintInfoDTO {
		return complaintDataJson as ComplaintInfoDTO;
	}
}

export const staticServicesRepository = new StaticServicesRepository();
