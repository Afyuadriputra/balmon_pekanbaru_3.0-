import { describe, it, expect } from 'vitest';
import { isTransitionEligible, PageTransitionController } from './page-transition';

describe('Task 17 — Balmon Spectral Page Transition: Eligibility Policy', () => {
	it('skips transition when from or to is missing', () => {
		expect(isTransitionEligible({ from: null, to: { url: new URL('http://localhost/profil') } })).toBe(
			false
		);
		expect(isTransitionEligible({ from: { url: new URL('http://localhost/') }, to: null })).toBe(
			false
		);
	});

	it('skips transition when willUnload is true (full page unload)', () => {
		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/') },
				to: { url: new URL('http://localhost/profil') },
				willUnload: true
			})
		).toBe(false);
	});

	it('skips transition on same-page hash changes (anchors)', () => {
		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/profil#tentang') },
				to: { url: new URL('http://localhost/profil#visi-misi') }
			})
		).toBe(false);

		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/layanan#pengukuran') },
				to: { url: new URL('http://localhost/layanan#faq') }
			})
		).toBe(false);
	});

	it('skips transition on same-page query parameter changes', () => {
		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/informasi-publik?kategori=regulasi') },
				to: { url: new URL('http://localhost/informasi-publik?kategori=laporan') }
			})
		).toBe(false);
	});

	it('skips transition when navigating to the identical URL', () => {
		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/kontak') },
				to: { url: new URL('http://localhost/kontak') }
			})
		).toBe(false);
	});

	it('triggers transition on actual pathname changes across routes', () => {
		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/') },
				to: { url: new URL('http://localhost/profil') }
			})
		).toBe(true);

		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/profil') },
				to: { url: new URL('http://localhost/layanan') }
			})
		).toBe(true);

		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/layanan') },
				to: { url: new URL('http://localhost/publikasi') }
			})
		).toBe(true);

		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/publikasi/berita') },
				to: { url: new URL('http://localhost/publikasi/berita/detail-1') }
			})
		).toBe(true);
	});

	it('triggers transition when navigating from /profil to homepage hash /#work-region', () => {
		expect(
			isTransitionEligible({
				from: { url: new URL('http://localhost/profil') },
				to: { url: new URL('http://localhost/#work-region') }
			})
		).toBe(true);
	});
});

describe('Task 17 — Balmon Spectral Page Transition: Controller State', () => {
	it('initializes in idle state', () => {
		const controller = new PageTransitionController();
		expect(controller.phase).toBe('idle');
		expect(controller.isTransitioning).toBe(false);
	});

	it('resets cleanly to idle state', () => {
		const controller = new PageTransitionController();
		controller.reset();
		expect(controller.phase).toBe('idle');
		expect(controller.isTransitioning).toBe(false);
	});
});

