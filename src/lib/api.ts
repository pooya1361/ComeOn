// lib/api.ts
import { Category, Game } from "./types";

const BASE_URL = "http://localhost:3001";

export interface LoginResponse {
    status: string;
    player: {
        name: string;
        avatar: string;
        event: string;
    };
}

export async function login(username: string, password: string): Promise<LoginResponse> {
    const res = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
        throw new Error(`Login failed: ${res.statusText}`);
    }

    return res.json();
}

export async function logout(username: string): Promise<{ status: string }> {
    const res = await fetch(`${BASE_URL}/logout`, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ username }),
    });

    if (!res.ok) {
        throw new Error(`Logout failed: ${res.statusText}`);
    }

    return res.json();
}

// Server-side functions
export async function getGamesServer(): Promise<Game[]> {
    const res = await fetch(`${BASE_URL}/games`, {
        next: { revalidate: 3600 }
    });
    if (!res.ok) throw new Error("Failed to fetch games");
    return res.json();
}

export async function getCategoriesServer(): Promise<Category[]> {
    const res = await fetch(`${BASE_URL}/categories`, {
        next: { revalidate: 3600 }
    });
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json();
}
