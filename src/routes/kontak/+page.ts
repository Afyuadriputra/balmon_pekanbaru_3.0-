import { getContactsRepository } from '$lib/repositories';
import { mapOfficeContactToLegacy } from '$lib/mappers/contacts.mapper';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = async ({ fetch }) => {
	const repo = getContactsRepository({ fetch });
	const dto = await repo.getOfficeContact();
	return {
		contact: mapOfficeContactToLegacy(dto)
	};
};
