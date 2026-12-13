import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import { getGame } from '@/sanity/util';
import { urlFor } from '@/sanity/image';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const contentType = 'image/png';

export const size = {
    width: 1200,
    height: 630,
};

export default async function Image({ params }: { params: Promise<{ slug: string; }>; }) {
    const { slug } = await params;
    const game = await getGame(slug);
    const graphic = urlFor(game.thumbnail).auto('format').url();
    const font = await readFile(
        path.join(process.cwd(), 'public/Orbitron-Bold.ttf')
    );

    if (!game) {
        notFound();
    }

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'row',
                    background: 'black',
                    color: 'white',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 64,
                    fontFamily: 'Orbitron'
                }}
            >
                <div style={{
                    display: 'flex'
                }}>
                    <img src={graphic}
                        alt={game.title}
                        style={{
                            width: '400px',
                            borderRadius: '30'
                        }} loading="eager" />
                </div>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '20'
                }}>
                    <div style={{
                        display: 'flex',
                        fontSize: '60'
                    }}>
                        TinkerBot
                    </div>
                    <div style={{
                        display: 'flex',
                        fontSize: '40'
                    }}>
                        {game.title}
                    </div>
                    <div style={{
                        display: 'flex',
                        width: '600px',
                        fontSize: '20'
                    }}>
                        {game.description}
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
            fonts: [
                {
                    name: 'Orbitron',
                    data: font,
                    style: 'normal',
                    weight: 700,
                },
            ],
        }
    );
}
