import {feed} from '../../lib/rss';

export const GET = (context) => feed('es', context.site);
