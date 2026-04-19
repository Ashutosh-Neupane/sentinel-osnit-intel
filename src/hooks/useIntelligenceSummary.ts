import { useState, useCallback } from "react";
import type { SearchResult } from "../shared/types";

export function useIntelligenceSummary() {
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const clear = useCallback(() => {
    setSummary(null);
  }, []);

  const requestSummary = useCallback(async (data: SearchResult) => {
    if (!data.records?.length) {
      setSummary(null);
      return;
    }

    setIsSummarizing(true);
    setSummary(null);
    try {
      const response = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: data.entity,
          records: data.records,
        }),
      });
      const payload = (await response.json()) as {
        summary?: string;
        error?: string;
      };

      if (!response.ok) {
        setSummary(
          payload.error ||
            "Intelligence summary generation failed due to a server error."
        );
        return;
      }

      setSummary(payload.summary ?? "No intelligence summary generated.");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("Summary generation failed:", message);
      setSummary(
        "Intelligence summary generation failed due to an internal error."
      );
    } finally {
      setIsSummarizing(false);
    }
  }, []);

  return { summary, isSummarizing, requestSummary, clear };
}
