import { ImHome3 } from 'react-icons/im';
import Link from 'next/link';
import type { Game } from '@/app/types';

export default function Nav({ games }: { games: Game[]; }) {
    return (
        <nav className="flex flex-col lg:flex-row items-center">
            <Link href="/" aria-label="Home"><ImHome3 style={{ fontSize: 50, color: 'black', marginRight: 12 }} aria-hidden="true" /></Link>
            {games.map(game => (
                <Link key={game._id} href={`/games/${game.slug}`} className="link text-black text-xl font-bold block lg:inline py-1 md:px-6 underline">{game.title}</Link>
            ))}
        </nav>
    );
}