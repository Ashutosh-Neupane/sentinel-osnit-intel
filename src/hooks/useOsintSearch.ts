import { useState, useCallback } from "react";
import type { SearchResult } from "../shared/types";

export function useOsintSearch() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);

  const runSearch = useCallback(async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;

    setIsLoading(true);
    setResult(null);
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity: trimmed }),
      });
      const data = (await response.json()) as SearchResult & { error?: string };
      if (!response.ok) {
        console.error("Search failed:", data.error || response.statusText);
        return;
      }
      setResult(data);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("Search failed:", message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { isLoading, result, runSearch };
}
