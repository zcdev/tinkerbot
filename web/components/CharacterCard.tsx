import PortableTextDisplay from './PortableTextDisplay';
import Image from 'next/image';
import { urlFor } from '@/sanity/image';
import type { Game } from '@/app/types';

export default function characterCard({ characters }: { characters: Game['gameCharacters']; }) {
    return (
        <div className="grid grid-cols-[repeat(1,minmax(220px, 1fr))] sm:grid-cols-[repeat(2,minmax(220px,350px))] lg:grid-cols-[repeat(3,minmax(220px,350px))] gap-4 lg:gap-12">
            {characters.map(character => (
                <div key={character.name} className="text-black">
                    <div className="aspect-square overflow-hidden rounded-xl">
                        <Image
                            src={urlFor(character.image).auto('format').url()}
                            alt={character.name}
                            width={300}
                            height={300}
                            className="h-full w-full object-cover"
                            loading="eager"
                        />
                    </div>
                    <h3 className="text-2xl mt-2">{character.name}</h3>
                    <PortableTextDisplay value={character.description} />
                </div>
            ))}
        </div>
    );
}