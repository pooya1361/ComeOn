"use client";

import { Button } from "@/components/ui/button";
import { useHydration } from "@/lib/hooks/useHydration";
import { selectPlayer } from "@/lib/store/playerSlice";
import { Game } from "@/lib/types";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSelector } from "react-redux";

interface GamePlayerProps {
    game: Game;
}

// Type definition for the comeon game library
interface ComeOnGame {
    launch: (gameCode: string) => void;
}

interface WindowWithComeon extends Window {
    comeon?: {
        game?: ComeOnGame;
    };
}

declare const window: WindowWithComeon;

export function GamePlayer({ game }: GamePlayerProps) {
    const router = useRouter();
    const player = useSelector(selectPlayer);
    const isHydrated = useHydration();

    // Redirect to login if not authenticated (after hydration)
    useEffect(() => {
        if (isHydrated) {
            const savedPlayer = localStorage.getItem("player");
            if (!player && !savedPlayer) {
                router.push("/login");
            }
        }
    }, [isHydrated, player, router]);

    // Launch game
    useEffect(() => {
        if (!game) return;

        const launchGame = () => {
            const gameContainer = document.getElementById("game-launch");
            if (!gameContainer) {
                // Element not ready yet, try again in a moment
                setTimeout(launchGame, 100);
                return;
            }

            if (window.comeon?.game?.launch) {
                window.comeon.game.launch(game.code);
                // Make iframe responsive after it's created
                setTimeout(() => {
                    const iframe = document.querySelector("#game-launch iframe") as HTMLIFrameElement;
                    if (iframe) {
                        iframe.style.width = "100%";
                        iframe.style.height = "600px";
                        iframe.style.maxWidth = "100%";
                    }
                }, 100);
            }
        };

        // Load the game launcher script if not already loaded
        if (typeof window !== "undefined" && !window.comeon?.game) {
            const script = document.createElement("script");
            script.src = "/lib/comeon.game-1.1.min.js";
            script.onload = launchGame;
            document.body.appendChild(script);
        } else {
            // comeon.game is already loaded, launch the game directly
            launchGame();
        }

        // Cleanup function
        return () => {
            const gameContainer = document.getElementById("game-launch");
            if (gameContainer) {
                gameContainer.innerHTML = "";
            }
        };
    }, [game]);

    const handleBackToGames = () => {
        // Clear the game iframe
        const gameContainer = document.getElementById("game-launch");
        if (gameContainer) {
            gameContainer.innerHTML = "";
        }
        router.push("/games");
    };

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

    return (
        <div className="min-h-screen p-4" data-testid="game-player">
            <div className="flex flex-col gap-4 max-w-6xl mx-auto">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold" data-testid="game-title">{game.name}</h1>
                    <Button onClick={handleBackToGames} variant="secondary" data-testid="back-to-games">
                        <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
                        Back to Games
                    </Button>
                </div>
                <div className="rounded-lg overflow-hidden border bg-black">
                    <div id="game-launch" className="w-full min-h-[600px] flex items-center justify-center" data-testid="game-launch-container">
                        {/* Game iframe will be injected here by comeon.game.launch() */}
                    </div>
                </div>
                <div>{game.description}</div>
            </div>
        </div>
    );
}
