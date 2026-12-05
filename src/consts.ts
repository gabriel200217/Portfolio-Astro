// Datos globales que no dependen del idioma.

export const NAME = 'Gabriel Chacon';
export const EMAIL = 'gabrielchacon200269@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/gabriel-chacon-39a882200';
export const LINKEDIN_LABEL = 'linkedin.com/in/gabriel-chacon-39a882200';
export const GITHUB_URL = 'https://github.com/gabriel200217';
export const GITHUB_LABEL = 'github.com/gabriel200217';

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Ruta base del sitio, siempre con barra final. */
const base = import.meta.env.BASE_URL.endsWith('/')
	? import.meta.env.BASE_URL
	: `${import.meta.env.BASE_URL}/`;

/** Construye una ruta interna respetando la ruta base del despliegue. */
export function path(relative = ''): string {
	return `${base}${relative.replace(/^\//, '')}`;
}

/** Ruta de inicio de cada idioma. */
export function homePath(locale: Locale): string {
	return locale === 'es' ? path() : path('en/');
}
