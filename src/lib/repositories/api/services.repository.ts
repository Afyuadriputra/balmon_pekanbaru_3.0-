/**
 * API Services Repository for Balmon Pekanbaru
 * Consumes /services, /services/{slug}, /portals, /faqs, /complaints
 * Validates against services domain contract.
 */

import type {
	ServiceItemDTO,
	PortalItemDTO,
	ServicePortalCategory,
	FaqItemDTO,
	ComplaintInfoDTO
} from '$lib/contracts';
import type { ServicesReader } from '../interfaces';
import { ApiClient, NotFoundError } from '$lib/api/client';
import { assertValidContract } from '$lib/contracts/validator';
import servicesSchema from '$lib/contracts/schemas/services.schema.json';

const serviceItemSchema = servicesSchema.properties.catalog.items;
const portalItemSchema = servicesSchema.properties.portals.items;
const faqItemSchema = servicesSchema.properties.faqs.items;
const complaintSchema = servicesSchema.properties.complaint;

export class ApiServicesRepository implements ServicesReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getCatalog(featured?: boolean): Promise<readonly ServiceItemDTO[]> {
		const data = await this.client.get<readonly ServiceItemDTO[]>('/services', {
			params: { featured }
		});

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'ServiceItemDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<ServiceItemDTO>(data[i], serviceItemSchema, `ServiceItemDTO[${i}]`);
		}

		return data;
	}

	async getServiceBySlug(slug: string): Promise<ServiceItemDTO | undefined> {
		try {
			const data = await this.client.get<ServiceItemDTO>(`/services/${encodeURIComponent(slug)}`);
			assertValidContract<ServiceItemDTO>(data, serviceItemSchema, `ServiceItemDTO(${slug})`);
			return data;
		} catch (err: unknown) {
			if (err instanceof NotFoundError) {
				return undefined;
			}
			throw err;
		}
	}

	async getPortals(category?: ServicePortalCategory): Promise<readonly PortalItemDTO[]> {
		const data = await this.client.get<readonly PortalItemDTO[]>('/portals', {
			params: { category }
		});

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'PortalItemDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<PortalItemDTO>(data[i], portalItemSchema, `PortalItemDTO[${i}]`);
		}

		return data;
	}

	async getFaqs(): Promise<readonly FaqItemDTO[]> {
		const data = await this.client.get<readonly FaqItemDTO[]>('/faqs');

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'FaqItemDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<FaqItemDTO>(data[i], faqItemSchema, `FaqItemDTO[${i}]`);
		}

		return data;
	}

	async getComplaintInfo(): Promise<ComplaintInfoDTO> {
		const data = await this.client.get<ComplaintInfoDTO>('/complaints');
		assertValidContract<ComplaintInfoDTO>(data, complaintSchema, 'ComplaintInfoDTO');
		return data;
	}
}
