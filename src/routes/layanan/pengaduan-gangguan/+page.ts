import { getServicesRepository, getContactsRepository } from '$lib/repositories';
import { mapComplaintInfoToLegacy } from '$lib/mappers/services.mapper';
import { mapOfficeContactToLegacy } from '$lib/mappers/contacts.mapper';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = async ({ fetch }) => {
	const servicesRepo = getServicesRepository({ fetch });
	const contactsRepo = getContactsRepository({ fetch });

	const [complaintDto, contactDto] = await Promise.all([
		servicesRepo.getComplaintInfo(),
		contactsRepo.getOfficeContact()
	]);

	return {
		complaint: mapComplaintInfoToLegacy(complaintDto),
		contact: mapOfficeContactToLegacy(contactDto)
	};
};
