import { getGamesServer } from "@/lib/api";
import { notFound } from "next/navigation";
import { GamePlayer } from "./GamePlayer";

// Generate static params for all games at build time
export async function generateStaticParams() {
    const games = await getGamesServer();

    return games.map((game) => ({
        id: game.code,
    }));
}

interface GamePageProps {
    params: Promise<{ id: string }>;
}

export default async function GamePage({ params }: GamePageProps) {
    const { id: gameCode } = await params;
    const games = await getGamesServer();
    const game = games.find(g => g.code === gameCode);

    if (!game) {
        notFound();
    }

    return <GamePlayer game={game} />;
}
