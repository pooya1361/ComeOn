import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from ".";

export interface Player {
    name: string;
    avatar: string;
    event: string;
}

interface PlayerState {
    data: Player | null;
}

const initialState: PlayerState = {
    data: null,
};

const playerSlice = createSlice({
    name: "player",
    initialState,
    reducers: {
        setPlayer: (state, action: PayloadAction<Player>) => {
            state.data = action.payload;
            if (typeof window !== "undefined") {
                localStorage.setItem("player", JSON.stringify(action.payload));
            }
        },
        clearPlayer: (state) => {
            state.data = null;
            if (typeof window !== "undefined") {
                localStorage.removeItem("player");
            }
        },
    },
});

export const { setPlayer, clearPlayer } = playerSlice.actions;
export const selectPlayer = (state: RootState) => state.player.data
export default playerSlice.reducer;
