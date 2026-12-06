// Connect Next.js to Sanity

import { createClient, type SanityClient } from '@sanity/client';

export const client: SanityClient = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
    apiVersion: '2026-10-24',
    useCdn: true,
    token: process.env.SANITY_API_WRITE_TOKEN,
});