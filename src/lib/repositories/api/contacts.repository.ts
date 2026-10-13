/**
 * API Contacts Repository for Balmon Pekanbaru
 * Consumes GET /contacts following OpenAPI 3.1 contract and validates responses.
 */

import type { OfficeContactDTO } from '$lib/contracts';
import type { ContactsReader } from '../interfaces';
import { ApiClient } from '$lib/api/client';
import { assertValidContract } from '$lib/contracts/validator';
import contactsSchema from '$lib/contracts/schemas/contacts.schema.json';

export class ApiContactsRepository implements ContactsReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getOfficeContact(): Promise<OfficeContactDTO> {
		const data = await this.client.get<OfficeContactDTO>('/contacts');
		assertValidContract<OfficeContactDTO>(data, contactsSchema, 'OfficeContactDTO');
		return data;
	}
}
