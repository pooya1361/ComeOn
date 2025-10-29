import { useSyncExternalStore } from "react";

/**
 * Custom hook to track hydration state
 * Returns true when the client-side hydration is complete
 * Uses useSyncExternalStore to avoid hydration warnings
 */
export function useHydration() {
  return useSyncExternalStore(
    // Subscribe function (no-op since we don't need to listen for changes)
    () => () => {},
    // Get client snapshot - always true on client
    () => true,
    // Get server snapshot - always false on server
    () => false
  );
}