"use client";

import { useHydration } from "@/lib/hooks/useHydration";
import { selectPlayer } from "@/lib/store/playerSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function Home() {
  const player = useSelector(selectPlayer);
  const router = useRouter();
  const isHydrated = useHydration();

  // Redirect to games if authenticated, or login if not (after hydration)
  useEffect(() => {
    if (isHydrated) {
      const savedPlayer = localStorage.getItem("player");
      if (player || savedPlayer) {
        router.push("/games");
      } else {
        router.push("/login");
      }
    }
  }, [isHydrated, player, router]);

  // Show loading during hydration
  if (!isHydrated) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <p className="text-lg text-white">Loading...</p>
      </div>
    );
  }

  if (!player) {
    return null;
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4">
    </main>
  );
}
