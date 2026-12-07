import { getContactsRepository } from '$lib/repositories';
import { mapOfficeContactToLegacy } from '$lib/mappers/contacts.mapper';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async ({ fetch }) => {
	const repo = getContactsRepository({ fetch });
	const dto = await repo.getOfficeContact();
	return {
		contact: mapOfficeContactToLegacy(dto)
	};
};
