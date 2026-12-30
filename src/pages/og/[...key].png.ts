import type {APIRoute, GetStaticPaths} from 'astro';
import {getCollection} from 'astro:content';
import {sections} from '../../i18n/ui';
import {postLang} from '../../lib/posts';
import {renderOgImage} from '../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
    const posts = await getCollection('blog');

    return [
        {params: {key: 'en'}, props: {title: 'Through code and life', label: 'sebastiancoding'}},
        {params: {key: 'es'}, props: {title: 'Entre la vida y el código', label: 'sebastiancoding'}},
        ...posts.map((post) => ({
            params: {key: post.id},
            props: {title: post.data.title, label: sections[post.data.category][postLang(post)].name},
        })),
    ];
};

export const GET: APIRoute<{title: string; label: string}> = async ({props}) =>
    new Response(await renderOgImage(props.title, props.label), {headers: {'Content-Type': 'image/png'}});
