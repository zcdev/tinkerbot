import Image from 'next/image';

export default function Header() {
    return (
        <header className="flex flex-col md:flex-row items-center pb-4">
            <Image src="/tinkerbot-logo.webp" alt="TinkerBot logo" width="180" height="180" loading="eager" />
            <div>
                <h1 className="text-sky-400 text-3xl lg:text-5xl">TinkerBot:<br className="lg:hidden" /> Little Games.<br className="lg:hidden" /> Big Ideas.</h1>
                <p className="text-xl mt-2">Kick off a learning journey led by curiosity and imagination. Pick a game and let the fun begin!</p>
            </div>
        </header>
    );
}