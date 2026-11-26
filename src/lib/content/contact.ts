import { staticContactsRepository } from '$lib/repositories/static/contacts.repository';
import { mapOfficeContactToLegacy } from '$lib/mappers/contacts.mapper';
import type { ContactLink, ContactData } from '$lib/types/contacts';

export type { ContactLink, ContactData };

// Canonical modular JSON via Static Repository & Mapper
export const contactData: ContactData = mapOfficeContactToLegacy(
	staticContactsRepository.getOfficeContactSync()
);

export const getContact = (): ContactData => contactData;
