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
                sizes="100vw"
                alt={alt}
                className="hero w-full md:hidden rounded-xl"
                loading="eager"
            />

            <Image
                src={urlFor(desktopImage).auto('format').url()}
                width={desktopWidth}
                height={desktopHeight}
                sizes="(max-width: 767px) 100vw, 880px"
                alt={alt}
                className="hero w-full hidden md:block rounded-xl"
                loading="eager"
            />
        </>

    );
}