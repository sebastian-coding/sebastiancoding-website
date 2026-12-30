import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';
import {categories} from './i18n/routes';

const blog = defineCollection({
    // Spanish posts live in the `es/` subfolder, which becomes part of the entry id
    loader: glob({pattern: '**/*.md', base: './src/content/blog'}),
    schema: ({image}) => z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        heroImage: image().optional(),
        category: z.enum(categories),
        type: z.enum(['post', 'poem']),
        // Same value on an English post and its Spanish version
        translationKey: z.string().optional(),
    }),
});

export const collections = {blog};
