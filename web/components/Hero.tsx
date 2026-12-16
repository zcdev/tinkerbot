import { getImageProps } from 'next/image';
import { urlFor } from '@/sanity/image';
import { getImageDimensions, type SanityImageSource } from '@sanity/asset-utils';

type HeroProps = {
    mobileImage: SanityImageSource;
    desktopImage: SanityImageSource;
    alt: string;
};

export default function Hero({ mobileImage, desktopImage, alt }: HeroProps) {
    const { width: mobileWidth, height: mobileHeight } = getImageDimensions(mobileImage);
    const { width: desktopWidth, height: desktopHeight } = getImageDimensions(desktopImage);

    const mobile = getImageProps({
        src: urlFor(mobileImage).auto('format').url(),
        width: mobileWidth,
        height: mobileHeight,
        sizes: '100vw',
        alt,
    });

    const desktop = getImageProps({
        src: urlFor(desktopImage).auto('format').url(),
        width: desktopWidth,
        height: desktopHeight,
        sizes: '832px',
        alt,
    });

    return (
        <picture>
            <source
                media="(min-width: 768px)"
                srcSet={desktop.props.srcSet}
                sizes={desktop.props.sizes}
            />
            <img {...mobile.props}
                className="rounded-xl"
                alt={alt}
                loading="eager"
                fetchPriority="high"
            />
        </picture>
    );
}