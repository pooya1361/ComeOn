"use client";

import type { AppDispatch } from "@/lib/store";
import { setPlayer } from "@/lib/store/playerSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export function HydratePlayer() {
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        const saved = localStorage.getItem("player");
        if (saved) {
            try {
                dispatch(setPlayer(JSON.parse(saved)));
            } catch {
                localStorage.removeItem("player");
            }
        }
    }, [dispatch]);

    return null;
}
