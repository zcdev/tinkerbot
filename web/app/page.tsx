import { gameQuery, homeQuery } from '@/sanity/queries';
import { cachedFetch, rankGames, sortGames } from '@/sanity/util';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import GameCard from '@/components/GameCard';
import type { Game } from '@/app/types';

export default async function Home() {
  const home = await cachedFetch(homeQuery);
  const games = await cachedFetch(gameQuery, {
    slug: null,
  });
  const sortedGames: Game[] = sortGames(games);
  const rankedGames: Game[] = rankGames(games);

  return (
    <main className="flex flex-col lg:flex-row pt-6">
      <div className="w-full lg:w-[1150px] bg-black p-6 rounded-xl h-auto lg:h-[1189px] mb-6 lg:mb-0 lg:mr-12">
        <Header />
        <section>
          <Hero mobileImage={home.thumbnail} desktopImage={home.hero} alt="TinkerBot Homepage Hero" location="home" />
          <section className="lg:flex">
            <section className="flex-row lg:flex-col w-full lg:w-[70%]">
              <h2 className="text-sky-400 text-3xl mt-8">Where Little Minds Make Big Discoveries!</h2>
              <p className="text-xl mt-4">
                At TinkerBot, we believe curiosity is the beginning of every great adventure.
              </p>
              <p className="text-xl mt-4">
                We create imaginative educational games that turn everyday learning into playful discoveries. From solving curious puzzles and exploring distant planets to running a bustling bakery, every adventure invites young minds to think creatively, solve problems, and discover something new.
              </p>
              <p className="text-xl mt-4">
                Because learning is more fun when you’re playing!
              </p>
            </section>
            <section className="flex-row lg:flex-col w-full lg:w-[30%] p-2">
              <h3 className="mt-8 text-xl text-white">Top 3 Most Popular Games</h3>
              <ol className="game-rank list-decimal list-inside">
                {rankedGames.map(game => (
                  <li className="text-xl pt-2" key={game._id}>{game.title} </li>
                ))}
              </ol>
            </section>
          </section>
        </section>
      </div>
      <aside className="w-full lg:max-w-[440px] h-auto lg:h-[1189px] overflow-none lg:overflow-y-auto lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden">
        {sortedGames.map(game => (
          <GameCard key={game._id} game={game} location="home" />
        ))}
      </aside>
    </main>
  );
}
