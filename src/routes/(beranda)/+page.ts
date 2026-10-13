import type { PageLoad } from './$types';
import type { LinkSource } from '$lib/content/media';
import {
	getContactsRepository,
	getPublicationsRepository,
	getSiteContentRepository
} from '$lib/repositories';
import { mapOfficeContactToLegacy } from '$lib/mappers/contacts.mapper';
import { mapNewsArticleToLegacy, mapFeaturedVideoToLegacy } from '$lib/mappers/publications.mapper';
import {
	mapHeroToLegacy,
	mapQuickAccessItemToLegacy,
	mapSiteMetaToLegacy
} from '$lib/mappers/site-content.mapper';

import {
	hero as staticHero,
	homeMeta as staticHomeMeta,
	quickAccess as staticQuickAccess,
	type QuickAccessItem
} from './data/01-intro';
import { role } from './data/02-role';
import { services } from './data/03-services';
import { coverage } from './data/04-coverage';
import { performance } from './data/05-performance';
import { updates as baseUpdates } from './data/06-updates';
import { connect as baseConnect, type ConnectData } from './data/07-connect';

export const prerender = true;

const external = (href: string): LinkSource => ({ type: 'external', href });

const formatDate = (date: string) =>
	new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(
		new Date(`${date}T00:00:00`)
	);

export const load: PageLoad = async ({ fetch }) => {
	const contactsRepo = getContactsRepository({ fetch });
	const publicationsRepo = getPublicationsRepository({ fetch });
	const siteContentRepo = getSiteContentRepository({ fetch });

	const [officeContactDto, articleDtos, featuredVideoDto, heroDto, editorialDto] =
		await Promise.all([
			contactsRepo.getOfficeContact(),
			publicationsRepo.getArticles(3),
			publicationsRepo.getFeaturedVideo(),
			siteContentRepo.getHero(),
			siteContentRepo.getHomepageEditorial()
		]);

	// 1. Dynamic Contact Resolution (Pilot A)
	const contactData = mapOfficeContactToLegacy(officeContactDto);
	const address = `${contactData.address.text} ${contactData.address.postalCode}`;

	const connect: ConnectData = {
		...baseConnect,
		contact: {
			coordinates: {
				latitude: contactData.map.latitude,
				longitude: contactData.map.longitude
			},
			googleMapsTarget: external(contactData.map.googleMapsTarget),
			googleMapsEmbedUrl: contactData.map.googleMapsEmbedUrl,
			mapTitle: baseConnect.contact.mapTitle,
			mapAction: baseConnect.contact.mapAction,
			mapBadge: baseConnect.contact.mapBadge,
			openMapLabel: baseConnect.contact.openMapLabel,
			address: {
				eyebrow: 'Alamat Kantor',
				text: address,
				directions: 'Petunjuk Lokasi',
				ariaLabel: 'Buka lokasi Balmon Pekanbaru di Google Maps'
			},
			actions: baseConnect.contact.actions,
			contactHeading: baseConnect.contact.contactHeading,
			phone: { ...contactData.phone },
			email: { ...contactData.email },
			whatsapp: {
				label: contactData.whatsapp.label,
				target: external(contactData.whatsapp.href)
			},
			instagram: {
				label: contactData.socials.instagram.label,
				target: external(contactData.socials.instagram.url)
			},
			hours: {
				days: contactData.serviceHours.days,
				time: contactData.serviceHours.time
			}
		}
	};

	// 2. Dynamic Publications Resolution (Pilot B)
	const video = mapFeaturedVideoToLegacy(featuredVideoDto);
	const mappedArticles = articleDtos.map(mapNewsArticleToLegacy);
	const newsItems = mappedArticles
		.filter((article) => Boolean(article.image))
		.slice(0, 3)
		.map((article) => ({
			date: formatDate(article.publishedAt),
			title: article.title,
			category: article.category,
			source: article.source,
			ratio: '16 : 6',
			target: { type: 'internal', href: `/publikasi/berita/${article.slug}` } as LinkSource,
			image: article.image!
		}));

	const updates = {
		...baseUpdates,
		news: {
			...baseUpdates.news,
			video,
			items: newsItems
		}
	};

	// 3. Dynamic Site Content (Hero & Quick Access)
	const hero = heroDto ? mapHeroToLegacy(heroDto) : staticHero;
	const meta = editorialDto ? mapSiteMetaToLegacy(editorialDto.meta) : staticHomeMeta;
	const quickAccess = editorialDto?.quickAccess
		? (editorialDto.quickAccess.map(mapQuickAccessItemToLegacy) as readonly QuickAccessItem[])
		: staticQuickAccess;

	return {
		meta,
		intro: {
			hero,
			quickAccess
		},
		role,
		services,
		coverage,
		performance,
		updates,
		connect
	};
};
