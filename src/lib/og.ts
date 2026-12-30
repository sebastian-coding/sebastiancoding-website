import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const font = (file: string) => readFile(join(process.cwd(), 'src/assets/og-fonts', file));
const fonts = Promise.all([font('atkinson-regular.woff'), font('atkinson-bold.woff')]);

type Node = {type: string; props: {style: Record<string, unknown>; children?: unknown}};
const box = (style: Record<string, unknown>, children?: unknown): Node =>
    ({type: 'div', props: {style: {display: 'flex', ...style}, children}});

/** Renders the 1200x630 image shown when a page is shared. */
export async function renderOgImage(title: string, label: string): Promise<Uint8Array<ArrayBuffer>> {
    const [regular, bold] = await fonts;

    const tree = box(
        {width: '100%', height: '100%', boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: '#fcfcfb', color: '#1c1b1a'},
        [
            box({alignItems: 'center', fontSize: 30, color: '#5f5c58'}, [
                box({width: 10, height: 34, marginRight: 20, background: '#b80f1c'}),
                label,
            ]),
            box({height: 300, alignItems: 'center'}, [
                box({height: 260, alignItems: 'center', fontSize: 220, lineHeight: 1, marginRight: 36}, '{'),
                box({width: 860, fontSize: title.length > 40 ? 62 : 76, fontWeight: 700, lineHeight: 1.15}, title),
            ]),
            box({justifyContent: 'space-between', fontSize: 30}, [
                box({fontWeight: 700}, 'Sebastian Cardozo'),
                box({color: '#5f5c58'}, 'sebastiancoding.com'),
            ]),
        ],
    );

    const svg = await satori(tree as Parameters<typeof satori>[0], {
        width: 1200,
        height: 630,
        fonts: [
            {name: 'Atkinson', data: regular, weight: 400, style: 'normal'},
            {name: 'Atkinson', data: bold, weight: 700, style: 'normal'},
        ],
    });

    return new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer());
}
