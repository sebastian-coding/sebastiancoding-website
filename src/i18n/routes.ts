// Single source of truth for URLs that exist in more than one language.
// Also imported by astro.config.mjs, so keep it free of Astro imports.

export type Lang = 'en' | 'es';

export const categories = ['decode-spot', 'act-of-breathing', 'distopica'] as const;
export type Category = typeof categories[number];

export type Alternates = Partial<Record<Lang, string>>;

export const pagePaths = {
    home: {en: '/', es: '/es/'},
    blog: {en: '/blog/', es: '/es/blog/'},
    about: {en: '/about/', es: '/es/sobre-mi/'},
} satisfies Record<string, Record<Lang, string>>;

export const sectionPaths: Record<Category, Alternates> = {
    'decode-spot': {en: '/blog/decode-spot/', es: '/es/blog/decode-spot/'},
    'act-of-breathing': {en: '/blog/act-of-breathing/', es: '/es/blog/hecho-de-respirar/'},
    'distopica': {es: '/es/blog/distopica/'},
};

export function postPath(id: string): string {
    return id.startsWith('es/') ? `/es/blog/${id.slice(3)}/` : `/blog/${id}/`;
}
