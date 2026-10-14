import { assertStaticContract } from '$lib/contracts/validator';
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
	getCatalogSync(featured?: boolean): readonly ServiceItemDTO[] {
		assertStaticContract(catalogData, 'services/catalog.json');
		const items = catalogData as readonly ServiceItemDTO[];
		return featured !== undefined ? items.filter((s) => s.featured === featured) : items;
	}

	async getCatalog(featured?: boolean): Promise<readonly ServiceItemDTO[]> {
		return this.getCatalogSync(featured);
	}

	getServiceBySlugSync(slug: string): ServiceItemDTO | undefined {
		assertStaticContract(catalogData, 'services/catalog.json');
		return (catalogData as readonly ServiceItemDTO[]).find((item) => item.slug === slug);
	}

	async getServiceBySlug(slug: string): Promise<ServiceItemDTO | undefined> {
		return this.getServiceBySlugSync(slug);
	}

	getPortalsSync(category?: ServicePortalCategory): readonly PortalItemDTO[] {
		assertStaticContract(portalsData, 'services/portals.json');
		const portals = portalsData as readonly PortalItemDTO[];
		return category ? portals.filter((p) => p.category === category) : portals;
	}

	async getPortals(category?: ServicePortalCategory): Promise<readonly PortalItemDTO[]> {
		return this.getPortalsSync(category);
	}

	getFaqsSync(): readonly FaqItemDTO[] {
		assertStaticContract(faqsData, 'services/faqs.json');
		return faqsData as readonly FaqItemDTO[];
	}

	async getFaqs(): Promise<readonly FaqItemDTO[]> {
		return this.getFaqsSync();
	}

	getComplaintInfoSync(): ComplaintInfoDTO {
		assertStaticContract(complaintDataJson, 'services/complaint.json');
		return complaintDataJson as ComplaintInfoDTO;
	}

	async getComplaintInfo(): Promise<ComplaintInfoDTO> {
		return this.getComplaintInfoSync();
	}
}

export const staticServicesRepository = new StaticServicesRepository();
