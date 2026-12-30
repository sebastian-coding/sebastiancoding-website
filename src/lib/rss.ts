import rss from '@astrojs/rss';
import {postPath, type Lang} from '../i18n/routes';
import {sections, ui} from '../i18n/ui';
import {SITE_TITLE} from '../consts';
import {getPosts} from './posts';

export async function feed(lang: Lang, site: URL) {
    const posts = await getPosts(lang);

    return rss({
        title: SITE_TITLE,
        description: ui[lang]['home.description'],
        site,
        customData: `<language>${lang}</language>`,
        items: posts.map((post) => ({
            title: post.data.title,
            description: post.data.description,
            pubDate: post.data.pubDate,
            categories: [sections[post.data.category][lang].name],
            link: postPath(post.id),
        })),
    });
}
