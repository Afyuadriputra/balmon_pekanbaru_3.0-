import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { INSTITUTION_IDENTITY } from './institution';

describe('Institutional Identity Configuration & Active UI Sync (M7)', () => {
	it('defines the exact official nomenclature and preserved short/ministry names', () => {
		expect(INSTITUTION_IDENTITY.officialName).toBe(
			'Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital Kelas I Pekanbaru'
		);
		expect(INSTITUTION_IDENTITY.shortName).toBe('Balmon Pekanbaru');
		expect(INSTITUTION_IDENTITY.ministry).toBe(
			'Kementerian Komunikasi dan Digital Republik Indonesia'
		);
		expect(INSTITUTION_IDENTITY.ministryShortName).toBe('KOMDIGI');
	});

	it('wires INSTITUTION_IDENTITY into Brand, Footer, Layout, and Profil without duplicate screen-reader text', () => {
		const brand = fs.readFileSync(
			path.resolve('src/lib/components/molecules/Brand.svelte'),
			'utf8'
		);
		const footer = fs.readFileSync(
			path.resolve('src/lib/components/organisms/shell/Footer.svelte'),
			'utf8'
		);
		const layout = fs.readFileSync(path.resolve('src/routes/+layout.svelte'), 'utf8');
		const profil = fs.readFileSync(path.resolve('src/routes/profil/+page.svelte'), 'utf8');

		expect(brand).toContain('INSTITUTION_IDENTITY');
		expect(brand).toContain('INSTITUTION_IDENTITY.officialNameMain');
		expect(brand).toContain('INSTITUTION_IDENTITY.classificationLocation');
		expect(brand).not.toContain('truncate');
		expect(brand).toContain('aria-label={INSTITUTION_IDENTITY.accessibleBrandLabel}');
		expect(brand).toContain('aria-hidden="true"');

		expect(footer).toContain('INSTITUTION_IDENTITY.officialName');
		expect(footer).not.toContain('© 2026 Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru');

		expect(layout).toContain('og:site_name');
		expect(layout).toContain('INSTITUTION_IDENTITY.officialName');

		expect(profil).toContain('INSTITUTION_IDENTITY.shortName');
		expect(profil).toContain('INSTITUTION_IDENTITY.officialName');
	});
});
