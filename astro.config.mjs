// @ts-check

import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// GitHub Pages sirve el repo Portfolio-Astro en esta URL, bajo una subcarpeta.
	site: 'https://gabriel200217.github.io',
	base: '/Portfolio-Astro',
	i18n: {
		defaultLocale: 'en',
		locales: ['es', 'en'],
	},
	integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'en',
				locales: { es: 'es', en: 'en' },
			},
		}),
	],
});
