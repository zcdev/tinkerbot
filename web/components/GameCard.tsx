import Link from "next/link";
import Hero from "./Hero";
import type { Game } from "@/app/types";

export default function GameCard({ game, location }: { game: Game; location: string; }) {
    return (
        <div className="w-full mb-5 flex flex-col">
            <Link href={`/games/${game.slug}`}>
                <Hero mobileImage={game.thumbnail} desktopImage={game.hero} alt={game.title} location={location} />
            </Link>
            <div className="flex justify-between pt-2">
                <h3 className="text-black text-xl inline">{game.title}</h3>
                <Link href={`/games/${game.slug}`} className="bg-black text-white text-sm font-bold text-right rounded-lg px-2 py-1">Play Now</Link>
            </div>
            <p className="text-black pt-2">{game.description}</p>
        </div>
    );
}