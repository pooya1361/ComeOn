"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useHydration } from "@/lib/hooks/useHydration";
import { selectPlayer } from "@/lib/store/playerSlice";
import { Category, Game } from "@/lib/types";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { GameCard } from "./GameCard";

interface GamesListProps {
    initialGames: Game[];
    initialCategories: Category[];
}

export function GamesList({ initialGames, initialCategories }: GamesListProps) {
    const router = useRouter();
    const player = useSelector(selectPlayer);
    const isHydrated = useHydration();
    const [selectedCategory, setSelectedCategory] = useState(0);
    const [searchTerm, setSearchTerm] = useState("");

    // Memoized function to get category acronyms and full names
    const getCategoryData = useMemo(() => {
        return (game: Game): { acronym: string; fullName: string }[] => {
            return game.categoryIds
                .filter(c => c !== 0)
                .map(c => initialCategories.find(ic => ic.id === c))
                .filter((category): category is Category => category !== undefined)
                .map(cat => ({
                    acronym: cat.name.split(" ").map(word => word[0]).join(""),
                    fullName: cat.name
                }));
        };
    }, [initialCategories]);

    // Redirect to login if not authenticated (after hydration)
    useEffect(() => {
        if (isHydrated) {
            const savedPlayer = localStorage.getItem("player");
            if (!player && !savedPlayer) {
                router.push("/login");
            }
        }
    }, [isHydrated, player, router]);

    // Show loading during hydration
    if (!isHydrated) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-2xl">Loading...</div>
            </div>
        );
    }

    // After hydration, check if player exists
    if (!player) {
        return null;
    }

    // Filter games based on category and search term
    const filteredGames = initialGames.filter(game => {
        const matchesCategory = selectedCategory === 0 || game.categoryIds.includes(selectedCategory);
        const matchesSearch = game.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Navigate to game page
    const handlePlayGame = (game: Game) => {
        router.push(`/games/${game.code}`);
    };

    return (
        <div className="min-h-screen p-4" data-testid="games-list">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-4" data-testid="games-title">Games</h1>

                    {/* Search Bar */}
                    <div className="relative mb-6">
                        <FontAwesomeIcon
                            icon={faSearch}
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        />
                        <Input
                            type="text"
                            placeholder="Search games..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                            data-testid="search-input"
                        />
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-2 mb-6" data-testid="category-filters">
                        {initialCategories.map((category) => (
                            <Button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                variant={selectedCategory === category.id ? "default" : "outline"}
                                className={
                                    selectedCategory === category.id
                                        ? "border-0"
                                        : "bg-white/10 backdrop-blur-md hover:bg-white/20 border-white/20"
                                }
                                data-testid={`category-${category.id}`}
                            >
                                {category.name}
                            </Button>
                        ))}
                    </div>

                    {/* Games count */}
                    <div className="mb-4" data-testid="games-count">
                        Showing {filteredGames.length} {filteredGames.length === 1 ? "game" : "games"}
                    </div>
                </div>

                {/* Games Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="games-grid">
                    {filteredGames.map((game) => (
                        <GameCard
                            key={game.code}
                            game={game}
                            categoryData={getCategoryData(game)}
                            onPlay={handlePlayGame}
                        />
                    ))}
                </div>

                {filteredGames.length === 0 && (
                    <div className="text-center py-12" data-testid="no-results">
                        <p className="text-xl">No games found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
