import { useEffect, useState } from "react";
import { searchYouTubeMusic } from "@/services/youtube.service";
import type { YouTubeVideo } from "@/types/youtube";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

const MIN_QUERY_LENGTH = 2;

export function useYouTubeSearch(query: string) {
  const debouncedQuery = useDebouncedValue(query.trim(), 500);
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (debouncedQuery.length < MIN_QUERY_LENGTH) {
      setVideos([]);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function runSearch() {
      setLoading(true);
      setError(null);

      try {
        const { videos: results } = await searchYouTubeMusic({
          query: debouncedQuery,
        });

        if (!cancelled) {
          setVideos(results);
        }
      } catch (err) {
        if (!cancelled) {
          setVideos([]);
          setError(err instanceof Error ? err.message : "Search failed");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    runSearch();

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  return { videos, loading, error };
}
