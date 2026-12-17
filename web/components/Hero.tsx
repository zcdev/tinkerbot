import { urlFor } from '@/sanity/image';
import { type SanityImageSource } from '@sanity/asset-utils';

type HeroProps = {
    mobileImage: SanityImageSource;
    desktopImage: SanityImageSource;
    alt: string;
};

export default function Hero({ mobileImage, desktopImage, alt }: HeroProps) {

    const mobileUrl = urlFor(mobileImage).auto('format').url();
    const desktopUrl = urlFor(desktopImage).auto('format').url();

    return (
        <picture>
            <source
                media="(min-width: 768px)"
                srcSet={desktopUrl}
            />

            <img
                src={mobileUrl}
                alt={alt}
                className="block w-full h-auto rounded-xl"
                loading="eager"
                fetchPriority="high"
            />
        </picture>
    );
}
