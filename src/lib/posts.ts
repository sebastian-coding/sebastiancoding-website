import {type CollectionEntry, getCollection} from 'astro:content';
import {type Alternates, type Category, type Lang, postPath} from '../i18n/routes';

export type Post = CollectionEntry<'blog'>;

export const postLang = (post: Post): Lang => post.id.startsWith('es/') ? 'es' : 'en';

export const postSlug = (post: Post): string => post.id.replace(/^es\//, '');

/** Posts of one language, newest first, optionally limited to one section. */
export async function getPosts(lang: Lang, category?: Category): Promise<Post[]> {
    const posts = await getCollection('blog', (post) =>
        postLang(post) === lang && (!category || post.data.category === category));

    return posts.sort((a, b) =>
        b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
}

/** The URL of a post in every language it exists in. */
export async function getPostAlternates(post: Post): Promise<Alternates> {
    const alternates: Alternates = {[postLang(post)]: postPath(post.id)};
    const key = post.data.translationKey;

    if (key) {
        for (const other of await getCollection('blog', ({data}) => data.translationKey === key)) {
            alternates[postLang(other)] = postPath(other.id);
        }
    }

    return alternates;
}

export function readingMinutes(post: Post): number {
    const words = post.body?.split(/\s+/).filter(Boolean).length ?? 0;
    return Math.max(1, Math.round(words / 200));
}
