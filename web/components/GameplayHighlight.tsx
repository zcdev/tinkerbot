import PortableTextDisplay from './PortableTextDisplay';
import Image from 'next/image';
import { urlFor } from '@/sanity/image';
import type { Game } from '@/app/types';

export default function GameplayHighlight({ highlights }: { highlights: Game['gameplayHighlights']; }) {
    return (
        <div>
            {highlights.map(highlight => (
                <div key={highlight.title} className="grid grid-cols-[4fr_6fr_2fr] gap-12">
                    <div className="w-full aspect-4/3 overflow-hidden rounded-xl mb-12">
                        <Image
                            src={urlFor(highlight.image).auto('format').url()}
                            alt={highlight.title}
                            width={1619}
                            height={917}
                            className="h-full w-full object-cover"
                            loading="eager"
                        />
                    </div>
                    <div className="text-black">
                        <h6 className="text-2xl mt-2">{highlight.title}</h6>
                        <PortableTextDisplay value={highlight.description} />
                    </div>
                </div>
            ))}
        </div>
    );
}