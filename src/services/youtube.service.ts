import type { YouTubeSearchResponse, YouTubeVideo } from "@/types/youtube";

const YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search";

type SearchMusicOptions = {
  query: string;
  maxResults?: number;
  pageToken?: string;
};

export async function searchYouTubeMusic({
  query,
  maxResults = 20,
  pageToken,
}: SearchMusicOptions): Promise<{ videos: YouTubeVideo[]; nextPageToken?: string }> {
  const apiKey = process.env.EXPO_PUBLIC_YOUTUBE_API_KEY;

  if (!apiKey) {
    throw new Error(
      "Missing EXPO_PUBLIC_YOUTUBE_API_KEY. Add it to a .env file in the project root."
    );
  }

  const params = new URLSearchParams({
    part: "snippet",
    q: query,
    type: "video",
    videoCategoryId: "10",
    maxResults: String(maxResults),
    key: apiKey,
  });

  if (pageToken) {
    params.set("pageToken", pageToken);
  }

  const response = await fetch(`${YOUTUBE_SEARCH_URL}?${params.toString()}`);

  if (!response.ok) {
    const body = (await response.json()) as YouTubeSearchResponse;
    throw new Error(body.error?.message ?? `YouTube API error (${response.status})`);
  }

  const data = (await response.json()) as YouTubeSearchResponse;

  const videos = data.items
    .filter((item) => item.id.kind === "youtube#video" && item.id.videoId)
    .map((item) => ({
      id: item.id.videoId!,
      title: item.snippet.title,
      channelTitle: item.snippet.channelTitle,
      thumbnailUrl:
        item.snippet.thumbnails.medium?.url ??
        item.snippet.thumbnails.default?.url ??
        "",
    }));

  return { videos, nextPageToken: data.nextPageToken };
}
