// @ts-ignore - Vite env types
const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

export interface VideoSnippet {
  publishedAt: string;
  channelId: string;
  title: string;
  description: string;
  thumbnails: {
    default: { url: string; width: number; height: number };
    medium: { url: string; width: number; height: number };
    high: { url: string; width: number; height: number };
  };
  channelTitle: string;
}

export interface VideoItem {
  kind: string;
  etag: string;
  id: {
    kind: string;
    videoId: string;
  };
  snippet: VideoSnippet;
}

export interface YouTubeSearchResponse {
  items: VideoItem[];
  nextPageToken?: string;
  pageInfo: {
    totalResults: number;
    resultsPerPage: number;
  };
}

export const searchVideos = async (
  query: string = 'programming',
  pageToken?: string,
  maxResults: number = 20
): Promise<YouTubeSearchResponse> => {
  const params = new URLSearchParams({
    part: 'snippet',
    type: 'video',
    q: query,
    key: API_KEY,
    maxResults: maxResults.toString(),
  });

  if (pageToken) {
    params.append('pageToken', pageToken);
  }

  const response = await fetch(`${BASE_URL}/search?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`YouTube API error: ${response.statusText}`);
  }

  const data: YouTubeSearchResponse = await response.json();
  return data;
};
