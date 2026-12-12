import type { Metadata } from 'next';
import { Space_Grotesk, Orbitron } from 'next/font/google';
import './globals.css';
import { gameQuery } from '@/sanity/queries';
import { cachedFetch, sortGames } from '@/sanity/util';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import type { Game } from '@/app/types';

const orbitron = Orbitron({
  variable: '--font-orbitron',
  subsets: ['latin'],
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'TinkerBot',
  description: 'TinkerBot is a personal web development project exploring fictional game concepts, creative ideas, and modern web technologies through an interactive game discovery experience.',
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const games = await cachedFetch(gameQuery, {
    slug: null,
  });
  const sortedGames: Game[] = sortGames(games);

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${orbitron.variable} antialiased`}
    >
      <body className="sky-background w-full min-h-full flex flex-col justify-center items-center p-6 lg:p-12 lg:pt-6">
        <div>
          <Nav games={sortedGames} />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
