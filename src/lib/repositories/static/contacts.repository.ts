import type { OfficeContactDTO } from '$lib/contracts';
import type { ContactsReader } from '../interfaces';
import officeData from '$lib/data/contacts/office.json';

export class StaticContactsRepository implements ContactsReader {
	getOfficeContact(): OfficeContactDTO {
		return officeData as OfficeContactDTO;
	}
}

export const staticContactsRepository = new StaticContactsRepository();
