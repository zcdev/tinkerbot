import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const contentType = 'image/png';

export const size = {
    width: 1200,
    height: 630,
};

export default async function Image() {
    const logo = await readFile(
        path.join(process.cwd(), 'public/tinkerbot-logo.png')
    );

    const font = await readFile(
        path.join(process.cwd(), 'public/Orbitron-Bold.ttf')
    );

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'black',
                    color: 'white',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 64,
                    fontFamily: 'Orbitron'
                }}
            >
                <img src={`data:image/png;base64,${logo.toString('base64')}`}
                    alt='TinkerBot'
                    style={{ width: '400px' }} loading="eager" />
                Welcome to TinkerBot!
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
