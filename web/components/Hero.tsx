import Image from 'next/image';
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

    return (
        <>

            <Image
                src={urlFor(mobileImage).auto('format').url()}
                width={mobileWidth}
                height={mobileHeight}
                alt={alt}
                className="hero md:hidden rounded-xl"
                loading="eager"
            />

            <Image
                src={urlFor(desktopImage).auto('format').url()}
                width={desktopWidth}
                height={desktopHeight}
                alt={alt}
                className="hero hidden md:block rounded-xl"
                loading="eager"
            />
        </>

    );
}