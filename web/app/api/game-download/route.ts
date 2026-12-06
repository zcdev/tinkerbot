import { NextResponse, NextRequest } from "next/server";
import { client } from '../../../sanity/client';
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

const ratelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "1 m"),
});

export async function POST(request: NextRequest) {
    try {
        // Get and validate GameId
        const { gameId } = await request.json();
        if (!gameId || typeof gameId !== "string") {
            return NextResponse.json(
                { error: "Invalid game ID" },
                { status: 400 }
            );
        }
        // Identify visitor IP
        const forwardedFor = request.headers.get("x-forwarded-for");

        const ip = forwardedFor?.split(",")[0].trim();

        if (!ip) {
            return NextResponse.json(
                { error: "Unable to identify visitor" },
                { status: 400 }
            );
        }
        // Apply rate limiting
        const key = `tinkerbot:download:${ip}`;

        const { success } =
            await ratelimit.limit(key);

        if (!success) {
            return NextResponse.json(
                { error: 'Too many requests.' },
                { status: 429 }
            );
        }
        // Verify game document
        const game = await client.getDocument(gameId);

        if (!game || game._type !== 'game') {
            return NextResponse.json(
                { error: 'Game not found' },
                { status: 404 }
            );
        }
        // Increment download counter
        await client
            .patch(gameId)
            .inc({ downloadClicks: 1 })
            .commit();

        return NextResponse.json({
            success: true,
        });

    } catch (error) {
        console.error("Download tracking error:", error);

        return NextResponse.json(
            { error: "Failed to track download." },
            { status: 500 }
        );
    }
}