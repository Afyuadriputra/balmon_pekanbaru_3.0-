import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { visualizer } from 'rollup-plugin-visualizer';

const placeholderRoutes = new Set([
	'/profil/tentang',
	'/profil/visi-misi',
	'/profil/tugas-fungsi',
	'/profil/struktur-organisasi',
	'/profil/wilayah-kerja',
	'/layanan',
	'/layanan/pengaduan-gangguan',
	'/layanan/informasi-spektrum',
	'/layanan/layanan-frekuensi',
	'/layanan/faq',
	'/layanan/pengukuran',
	'/layanan/sertifikasi',
	'/layanan/konsultasi',
	'/layanan/perizinan',
	'/informasi-publik',
	'/informasi-publik/ppid',
	'/informasi-publik/regulasi',
	'/informasi-publik/sop',
	'/informasi-publik/laporan',
	'/informasi-publik/dokumen',
	'/publikasi/video',
	'/publikasi/berita',
	'/publikasi/pengumuman',
	'/publikasi/galeri',
	'/edukasi',
	'/kontak'
]);

export default defineConfig({
	envPrefix: ['VITE_', 'BALMON_'],
	plugins: [
		{
			name: 'standalone-contract-validator',
			enforce: 'pre',
			resolveId(source, importer, options) {
				if (
					!options?.ssr &&
					source === './schema-validator.js' &&
					importer &&
					importer.replace(/\\/g, '/').includes('/src/lib/contracts/')
				) {
					return path.resolve('src/lib/contracts/browser-validator.js');
				}
				return null;
			}
		},
		tailwindcss(),

		sveltekit({
			prerender: {
				handleHttpError: ({ status, path, referrer, message }) => {
					if (status === 404 && referrer === '/' && placeholderRoutes.has(path)) {
						return;
					}

					throw new Error(message);
				}
			},

			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			inlineStyleThreshold: 8192,

			adapter: adapter()
		}),

		visualizer({
			filename: 'bundle-stats.json',
			template: 'raw-data',
			gzipSize: true,
			brotliSize: true,
			emitFile: true,
			open: false
		})
	],

	test: {
		expect: {
			requireAssertions: true
		},

		projects: [
			{
				extends: './vite.config.ts',

				test: {
					name: 'client',

					browser: {
						enabled: true,
						provider: playwright(),
						instances: [
							{
								browser: 'chromium',
								headless: true
							}
						]
					},

					include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
					exclude: ['src/lib/server/**']
				}
			},

			{
				extends: './vite.config.ts',

				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
