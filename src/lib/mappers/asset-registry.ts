// 01. HERO ASSETS
import heroDesktop from '$lib/assets/hero/heroriau.png';
import heroMobile from '$lib/assets/hero/mobilev2.png';

// 02. INSTITUTION ASSETS (ganti tes1.png -> about-building.webp >=2560px setelah konversi sharp)
import roleMainVisual from '$lib/assets/institution/tes1.png';
import roleFunctionsVisual from '$lib/assets/hero/riau-map.svg';
import roleRadioTv from '$lib/assets/institution/radio-tv.webp';
import roleSeluler from '$lib/assets/institution/seluler-bts.webp';
import roleMicrowave from '$lib/assets/institution/microwave-link.webp';
import roleSatelit from '$lib/assets/institution/satelit.webp';
import roleIotRadio from '$lib/assets/institution/iot-radio.webp';

// 03. SERVICES & COVERAGE ASSETS
import servicesMeasurement from '$lib/assets/services/measurement.webp';
import servicesCertification from '$lib/assets/services/certification.webp';
import servicesConsultation from '$lib/assets/services/consultation.webp';
import servicesLicensing from '$lib/assets/services/licensing.webp';
import servicesComplaint from '$lib/assets/services/complaint.webp';
import coverageMapRiau from '$lib/assets/coverage/peta-riau.webp';

// 04. REGISTRY MAP
export const localAssets: Record<string, string> = {
	'hero-desktop': heroDesktop, 'hero-mobile': heroMobile,
	'role-main-visual': roleMainVisual, 'role-functions-visual': roleFunctionsVisual,
	'role-radio-tv': roleRadioTv, 'role-seluler': roleSeluler, 'role-microwave': roleMicrowave,
	'role-satelit': roleSatelit, 'role-iot-radio': roleIotRadio,
	'services-measurement': servicesMeasurement, 'services-certification': servicesCertification,
	'services-consultation': servicesConsultation, 'services-licensing': servicesLicensing,
	'services-complaint': servicesComplaint, 'coverage-map-riau': coverageMapRiau
};

// 05. RESOLVER
export function getLocalAsset(key: string): string {
	const src = localAssets[key];
	if (!src) {
		console.warn(`[AssetRegistry] Asset key not found: "${key}"`);
		return '';
	}
	return src;
}