import { geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, MultiPolygon, Polygon } from 'geojson';

export const HERO_MAP_SIZE = 600;
const MAP_PAD = 36;

export type HeroMapFeature = { readonly id: string; readonly name: string; readonly d: string };
export type HeroMapData = {
	readonly features: readonly HeroMapFeature[];
	readonly beacon: readonly [number, number] | null;
};

export async function buildHeroMapData(
	fetchFn: typeof fetch,
	coords?: { latitude: number; longitude: number }
): Promise<HeroMapData | null> {
	try {
		const res = await fetchFn('/geojson/riau.geojson');
		if (!res.ok) {
			console.warn('[HeroMap] Gagal memuat /geojson/riau.geojson:', res.status);
			return null;
		}
		const geojson = (await res.json()) as FeatureCollection<MultiPolygon | Polygon>;
		if (geojson.type !== 'FeatureCollection' || !Array.isArray(geojson.features) || !geojson.features.length) {
			console.warn('[HeroMap] Format GeoJSON tidak valid.');
			return null;
		}

		const projection = geoMercator().fitExtent(
			[[MAP_PAD, MAP_PAD], [HERO_MAP_SIZE - MAP_PAD, HERO_MAP_SIZE - MAP_PAD]],
			geojson
		);
		const draw = geoPath(projection);
		const features: HeroMapFeature[] = [];
		for (const [i, f] of geojson.features.entries()) {
			const d = draw(f) ?? '';
			if (!d) continue;
			const rawProvince = f.properties?.province;
			const name = (typeof rawProvince === 'string' ? rawProvince.trim() : '') || `wilayah-${i}`;
			features.push({ id: `${i}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, name, d });
		}

		let beacon: readonly [number, number] | null = null;
		if (coords && Number.isFinite(coords.longitude) && Number.isFinite(coords.latitude)) {
			const pt = projection([coords.longitude, coords.latitude]);
			if (pt && Number.isFinite(pt[0]) && Number.isFinite(pt[1])) beacon = [pt[0], pt[1]];
		}
		return features.length ? { features, beacon } : null;
	} catch (error) {
		console.error('[HeroMap] Error membangun peta SVG hero:', error);
		return null;
	}
}