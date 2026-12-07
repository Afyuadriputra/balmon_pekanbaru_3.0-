import { getPublicInformationRepository } from '$lib/repositories';
import { mapPpidInfoToLegacy } from '$lib/mappers/public-information.mapper';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async ({ fetch }) => {
	const repo = getPublicInformationRepository({ fetch });
	const ppidDto = await repo.getPpidInfo();

	return {
		ppid: mapPpidInfoToLegacy(ppidDto)
	};
};
