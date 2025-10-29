"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Game } from "@/lib/types";
import { faInfoCircle, faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useState } from "react";

interface GameCardProps {
    game: Game;
    categoryData: {
        acronym: string;
        fullName: string;
    }[];
    onPlay: (game: Game) => void;
}

export function GameCard({ game, categoryData, onPlay }: GameCardProps) {
    const [showFullDescription, setShowFullDescription] = useState(false);
    const isLongDescription = game.description.length > 100;


    return (
        <Card className="bg-gray-100 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all duration-200 overflow-hidden">
            <CardHeader className="p-0">
                <div className="aspect-video relative overflow-hidden flex items-center justify-center">
                    {/* Game image */}
                    <Image
                        src={`/${game.icon}`}
                        alt={game.name}
                        fill
                        className="object-contain p-4"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
            </CardHeader>
            <CardContent className="p-4">
                <div className="flex justify-between">
                    <CardTitle className="mb-2 text-lg">{game.name}</CardTitle>
                    <div className="flex items-center gap-1">
                        {categoryData.map((category, index) =>
                            <span
                                key={`${category.acronym}-${index}`}
                                className="px-1 text-[10px] font-medium text-white bg-gray-600 border rounded cursor-help"
                                title={category.fullName}
                            >
                                {category.acronym}
                            </span>
                        )}
                    </div>
                </div>
                <CardDescription className={`text-sm mb-4 ${showFullDescription ? '' : 'line-clamp-3'}`}>
                    {game.description}
                </CardDescription>
                <div className="flex justify-end">
                    {isLongDescription && (
                        <Button
                            variant="link"
                            size="sm"
                            onClick={() => setShowFullDescription(!showFullDescription)}
                            className="text-xs mb-3 p-0 h-auto text-blue-500"
                        >
                            <FontAwesomeIcon icon={faInfoCircle} className="text-xs" />
                            {showFullDescription ? 'Show less' : 'Read more'}
                        </Button>
                    )}
                </div>
                <Button
                    onClick={() => onPlay(game)}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white cursor-pointer"
                >
                    <FontAwesomeIcon icon={faPlay} className="mr-2" />
                    Play
                </Button>
            </CardContent>
        </Card>
    );
}
