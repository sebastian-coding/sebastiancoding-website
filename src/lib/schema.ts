import {AUTHOR, SITE_TITLE, SOCIALS} from '../consts';

export function person(site: URL) {
    return {
        '@type': 'Person',
        '@id': new URL('/#person', site).href,
        name: AUTHOR,
        alternateName: SITE_TITLE,
        url: site.href,
        jobTitle: 'Software Engineer',
        sameAs: SOCIALS.map((social) => social.url),
    };
}

export const personGraph = (site: URL) => [
    {'@context': 'https://schema.org', ...person(site)},
    {'@context': 'https://schema.org', '@type': 'WebSite', name: SITE_TITLE, url: site.href, inLanguage: ['en', 'es']},
];
