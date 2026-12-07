import type { SanityImageSource } from '@sanity/asset-utils';
import type { PortableTextBlock } from '@portabletext/types';

type Character = {
    name: string;
    description: PortableTextBlock[];
    image: SanityImageSource;
};

type Highlight = {
    title: string;
    description: PortableTextBlock[];
    image: SanityImageSource;
};

export type Game = {
    _id: string;
    title: string;
    slug: string;
    tagline: string;
    description: string;
    story: PortableTextBlock[];
    thumbnail: SanityImageSource;
    hero: SanityImageSource;
    skills: string[];
    gameCharacters: Character[];
    gameplayHighlights: Highlight[];
    downloadClicks: number;
};