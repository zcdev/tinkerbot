import { cacheLife } from 'next/cache';
import { client } from './client';

/**
 * Cached Sanity data-fetching functions.
 * Each query uses Next.js caching to optimize server-side rendering.
 */
export async function cachedFetch(
    query: string,
    params: Record<string, string | null> = {}
) {
    'use cache';
    cacheLife('hours');

    return client.fetch(query, params);
}

export function sortGames<T extends { title: string; }>(games: T[]): T[] {
    return [...games].sort((a, b) => a.title.localeCompare(b.title));
}

export function rankGames<T extends { downloadClicks: number; }>(games: T[]): T[] {
    return [...games].sort((a, b) => b.downloadClicks - a.downloadClicks).slice(0, 3);
}