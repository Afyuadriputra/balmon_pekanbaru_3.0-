import { assertStaticContract } from '$lib/contracts/validator';
import type { OfficeContactDTO } from '$lib/contracts';
import type { ContactsReader } from '../interfaces';
import officeData from '$lib/data/contacts/office.json';

export class StaticContactsRepository implements ContactsReader {
	getOfficeContactSync(): OfficeContactDTO {
		assertStaticContract(officeData, 'contacts/office.json');
		return officeData as OfficeContactDTO;
	}

	async getOfficeContact(): Promise<OfficeContactDTO> {
		return this.getOfficeContactSync();
	}
}

export const staticContactsRepository = new StaticContactsRepository();
