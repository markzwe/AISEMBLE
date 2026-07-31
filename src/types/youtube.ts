export type YouTubeVideo = {
  id: string;
  title: string;
  channelTitle: string;
  thumbnailUrl: string;
};

export type YouTubeSearchResponse = {
  kind: string;
  nextPageToken?: string;
  items: Array<{
    id: {
      kind: string;
      videoId?: string;
    };
    snippet: {
      title: string;
      channelTitle: string;
      thumbnails: {
        medium?: { url: string };
        default?: { url: string };
      };
    };
  }>;
  error?: {
    message: string;
    code: number;
  };
};
