import { describe, it, expect } from 'vitest';
import { navigation, type NavigationChild } from './data/navigation';
import { submenuIcons, type SubmenuIconKey } from './data/navigation-icons';

function getAllSubmenuChildren(): NavigationChild[] {
	const result: NavigationChild[] = [];
	for (const item of navigation) {
		if (item.children) {
			for (const child of item.children) {
				result.push(child);
			}
		}
	}
	return result;
}

describe('Task 16.1 — Navigation Architecture & Submenu Icons Contract', () => {
	it('defines exactly 21 submenu items across all navigation parents', () => {
		const allChildren = getAllSubmenuChildren();
		expect(allChildren).toHaveLength(21);
	});

	it('ensures every child has label, href, and a valid semantic icon key', () => {
		const allChildren = getAllSubmenuChildren();
		for (const child of allChildren) {
			expect(child.label).toBeTruthy();
			expect(child.href).toBeTruthy();
			expect(child.icon).toBeTruthy();
			expect(child.icon in submenuIcons).toBe(true);
			const iconKey = child.icon as SubmenuIconKey;
			expect(submenuIcons[iconKey]).toBeDefined();
		}
	});

	it('verifies exact icon assignments match the Task 16.1 specification', () => {
		const expectedIcons: Record<string, string> = {
			// Profil (6)
			'Profil Balmon': 'landmark',
			'Tentang Balmon': 'info',
			'Visi & Misi': 'target',
			'Tugas & Fungsi': 'list-checks',
			'Struktur Organisasi': 'network',
			'Wilayah Kerja': 'map-pinned',

			// Layanan (7)
			'Semua Layanan': 'layout-grid',
			'Portal Layanan Resmi': 'app-window',
			'Pengukuran Spektrum': 'scan-search',
			Konsultasi: 'messages-square',
			'Sertifikasi Perangkat': 'badge-check',
			FAQ: 'circle-help',
			'Pengaduan Gangguan': 'message-square-warning',

			// Informasi Publik (5)
			'Informasi Publik': 'files',
			PPID: 'folder-open',
			Regulasi: 'scale',
			'Standar Layanan': 'clipboard-check',
			Laporan: 'file-text',

			// Publikasi (3)
			'Portal Publikasi': 'panels-top-left',
			'Berita & Kegiatan': 'newspaper',
			'Edukasi Spektrum': 'book-open'
		};

		const allChildren = getAllSubmenuChildren();
		for (const child of allChildren) {
			expect(child.icon).toBe(expectedIcons[child.label]);
		}
	});

	it('maintains desktop primary menu items without submenu icons', () => {
		for (const item of navigation) {
			expect(item).not.toHaveProperty('icon');
			expect(item.mobileIcon).toBeTruthy();
		}
	});

	it('preserves all canonical URLs and hashes without alteration', () => {
		const hrefs: string[] = [];
		for (const item of navigation) {
			hrefs.push(item.href);
			if (item.children) {
				for (const child of item.children) {
					hrefs.push(child.href);
				}
			}
		}
		expect(hrefs).toContain('/');
		expect(hrefs).toContain('/profil');
		expect(hrefs).toContain('/profil#tentang');
		expect(hrefs).toContain('/profil#visi-misi');
		expect(hrefs).toContain('/profil#tugas-fungsi');
		expect(hrefs).toContain('/profil#struktur-organisasi');
		expect(hrefs).toContain('/#work-region');
		expect(hrefs).toContain('/layanan');
		expect(hrefs).toContain('/layanan#portal-resmi');
		expect(hrefs).toContain('/layanan#pengukuran');
		expect(hrefs).toContain('/layanan#konsultasi');
		expect(hrefs).toContain('/layanan#sertifikasi');
		expect(hrefs).toContain('/layanan#faq');
		expect(hrefs).toContain('/layanan/pengaduan-gangguan');
		expect(hrefs).toContain('/informasi-publik');
		expect(hrefs).toContain('/informasi-publik/ppid');
		expect(hrefs).toContain('/informasi-publik?kategori=regulasi');
		expect(hrefs).toContain('/informasi-publik?kategori=layanan');
		expect(hrefs).toContain('/informasi-publik?kategori=laporan');
		expect(hrefs).toContain('/publikasi');
		expect(hrefs).toContain('/publikasi/berita');
		expect(hrefs).toContain('/edukasi');
		expect(hrefs).toContain('/kontak');
	});
});
