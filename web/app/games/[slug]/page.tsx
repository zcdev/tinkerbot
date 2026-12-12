import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PillList from '@/components/PillList';
import PortableTextDisplay from '@/components/PortableTextDisplay';
import CharacterCard from '@/components/CharacterCard';
import GameplayHighlight from '@/components/GameplayHighlight';
import GameControl from '@/components/GameControl';
import { getGame } from '@/sanity/util';
export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string; }>; }) {
    const { slug } = await params;
    const game = await getGame(slug);

    if (!game) {
        notFound();
    }

    return {
        title: game.title,
        description: game.description,
    };
}

export default async function Game({ params }: { params: Promise<{ slug: string; }>; }) {
    const { slug } = await params;
    const game = await getGame(slug);

    if (!game) {
        notFound();
    }

    return (
        <main className="flex-col lg:flex-row pt-6">
            <section className="w-full lg:max-w-[1632px] bg-black p-6 rounded-xl h-auto mb-6 lg:mb-0">
                <Header />
                <section className="w-full flex flex-col lg:block">
                    <div className="w-full lg:w-[75%] float-left">
                        <Hero mobileImage={game.thumbnail} desktopImage={game.hero}
                            alt={game.title} />
                    </div>
                    <div className="w-full lg:w-[25%] float-right order-last lg:pl-6">
                        <h2 className="text-xl md:text-2xl text-sky-400">Learning Through Play:</h2>
                        <PillList skills={game.skills} />
                    </div>
                    <div className="w-full clear-both">
                        <h3 className="text-sky-400 text-2xl md:text-3xl pt-8 lg:mt-8 mb-6">{game.title}</h3>
                        <p className="text-xl mt-4 mb-6">
                            {game.tagline}
                        </p>
                        <PortableTextDisplay value={game.story} />
                    </div>
                </section>
            </section>
            <section className="flex flex-col w-full w-full lg:max-w-[1632px] mt-12">
                <h4 className='text-2xl md:text-3xl text-black mb-6'>Meet the Characters</h4>
                <CharacterCard characters={game.gameCharacters} />
                <h5 className='text-2xl text-3xl text-black mb-6 mt-4'>Gameplay Highlights</h5>
                <GameplayHighlight highlights={game.gameplayHighlights} />
            </section>
            <GameControl gameId={game._id} />
        </main>
    );
}
