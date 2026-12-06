import { NextResponse } from "next/server";
import { client } from '../../../sanity/client';

export async function POST(request: Request) {
    try {
        // Get GameId
        const { gameId } = await request.json();
        if (!gameId || typeof gameId !== "string") {
            return NextResponse.json(
                { error: "Invalid game ID" },
                { status: 400 }
            );
        }

        // Verify that the document exists and is a game
        const game = await client.getDocument(gameId);

        if (!game || game._type !== 'game') {
            return NextResponse.json(
                { error: 'Game not found' },
                { status: 404 }
            );
        }

        // Increment the download counter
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