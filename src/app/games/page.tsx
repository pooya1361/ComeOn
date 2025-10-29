import { getCategoriesServer, getGamesServer } from "@/lib/api";
import { GamesList } from "./GamesList";

export default async function GamesPage() {
    const [games, categories] = await Promise.all([
        getGamesServer(),
        getCategoriesServer()
    ]);

    return <GamesList initialGames={games} initialCategories={categories} />;
}
