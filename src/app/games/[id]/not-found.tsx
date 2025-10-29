import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">Game Not Found</h1>
                <p className="text-xl text-gray-600 mb-6">
                    The game you're looking for doesn't exist or has been removed.
                </p>
                <Link href="/games">
                    <Button variant="default">
                        Back to Games
                    </Button>
                </Link>
            </div>
        </div>
    );
}
