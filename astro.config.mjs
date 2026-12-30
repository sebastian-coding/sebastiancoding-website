import {readdirSync, readFileSync} from 'node:fs';
import {defineConfig, fontProviders} from 'astro/config';
import partytown from '@astrojs/partytown';
import sitemap from '@astrojs/sitemap';
import {pagePaths, postPath, sectionPaths} from './src/i18n/routes.ts';

const site = 'https://sebastiancoding.com';

/** Maps every translated URL to its language versions, for the sitemap. */
function sitemapAlternates() {
    const posts = new Map();
    for (const file of readdirSync('./src/content/blog', {recursive: true})) {
        if (!file.endsWith('.md')) continue;
        const key = readFileSync(`./src/content/blog/${file}`, 'utf8').match(/^translationKey: '(.+)'$/m)?.[1];
        if (!key) continue;
        const id = file.replace(/\.md$/, '');
        posts.set(key, {...posts.get(key), [id.startsWith('es/') ? 'es' : 'en']: postPath(id)});
    }

    const byUrl = new Map();
    for (const group of [...Object.values(pagePaths), ...Object.values(sectionPaths), ...posts.values()]) {
        const links = Object.entries(group).map(([lang, path]) => ({lang, url: site + path}));
        if (links.length > 1) links.forEach((link) => byUrl.set(link.url, links));
    }
    return byUrl;
}

const alternates = sitemapAlternates();

const fontsource = (family, weights, styles = ['normal']) => weights.flatMap((weight) => styles.map((style) => ({
    weight,
    style,
    src: [`./node_modules/@fontsource/${family}/files/${family}-latin-${weight}-${style}.woff2`],
})));

// https://astro.build/config
export default defineConfig({
    site,
    trailingSlash: 'always',
    // Keep the spaces between inline elements that Astro's default would remove
    compressHTML: true,
    integrations: [
        sitemap({
            filter: (page) => !page.includes('/404'),
            serialize: (item) => ({...item, links: alternates.get(item.url)}),
        }),
        partytown({config: {forward: ['dataLayer.push']}}),
    ],
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'es'],
    },
    fonts: [
        {
            provider: fontProviders.local(),
            name: 'Atkinson Hyperlegible Next',
            cssVariable: '--font-sans',
            fallbacks: ['system-ui', 'sans-serif'],
            options: {variants: fontsource('atkinson-hyperlegible-next', [400, 700, 800], ['normal', 'italic'])},
        },
        {
            provider: fontProviders.local(),
            name: 'Atkinson Hyperlegible Mono',
            cssVariable: '--font-mono',
            fallbacks: ['ui-monospace', 'monospace'],
            options: {variants: fontsource('atkinson-hyperlegible-mono', [400, 700])},
        },
        {
            provider: fontProviders.local(),
            name: 'Newsreader',
            cssVariable: '--font-serif',
            fallbacks: ['Georgia', 'serif'],
            options: {variants: fontsource('newsreader', [400], ['normal', 'italic'])},
        },
    ],
    image: {
        layout: 'constrained',
        responsiveStyles: true,
    },
    markdown: {
        shikiConfig: {
            themes: {light: 'github-light', dark: 'github-dark'},
            defaultColor: 'light-dark()',
        },
    },
});
