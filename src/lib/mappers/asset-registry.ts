/**
 * Asset Registry for local bundled WebP images
 * Bridges semantic asset keys from modular JSON/DTOs to Vite bundler imports
 */

import heroDesktop from '../../routes/(beranda)/sections/01-intro/asset/backround-1.webp';
import heroMobile from '../../routes/(beranda)/sections/01-intro/asset/backroundmobile-1.webp';

import roleMainVisual from '../../routes/(beranda)/sections/02-role/asset/MainVisual1.webp';
import roleRadioTv from '../../routes/(beranda)/sections/02-role/asset/Radio & TV.webp';
import roleSeluler from '../../routes/(beranda)/sections/02-role/asset/Seluler & BTS.webp';
import roleMicrowave from '../../routes/(beranda)/sections/02-role/asset/Microwave Link.webp';
import roleSatelit from '../../routes/(beranda)/sections/02-role/asset/Satelit.webp';
import roleIotRadio from '../../routes/(beranda)/sections/02-role/asset/IoT & Radio.webp';

import servicesMeasurement from '../../routes/(beranda)/sections/03-services/asset/Measurement.webp';
import servicesCertification from '../../routes/(beranda)/sections/03-services/asset/Certification.webp';
import servicesConsultation from '../../routes/(beranda)/sections/03-services/asset/Consultation.webp';
import servicesLicensing from '../../routes/(beranda)/sections/03-services/asset/Licensing.webp';
import servicesComplaint from '../../routes/(beranda)/sections/03-services/asset/Complaint.webp';

import coverageMapRiau from '../../routes/(beranda)/assets/Peta Infografis Provinsi Riau.webp';

export const localAssets: Record<string, string> = {
	'hero-desktop': heroDesktop,
	'hero-mobile': heroMobile,
	'role-main-visual': roleMainVisual,
	'role-radio-tv': roleRadioTv,
	'role-seluler': roleSeluler,
	'role-microwave': roleMicrowave,
	'role-satelit': roleSatelit,
	'role-iot-radio': roleIotRadio,
	'services-measurement': servicesMeasurement,
	'services-certification': servicesCertification,
	'services-consultation': servicesConsultation,
	'services-licensing': servicesLicensing,
	'services-complaint': servicesComplaint,
	'coverage-map-riau': coverageMapRiau
};

export function getLocalAsset(key: string): string {
	const src = localAssets[key];
	if (!src) {
		console.warn(`[AssetRegistry] Asset key not found: "${key}"`);
		return '';
	}
	return src;
}
