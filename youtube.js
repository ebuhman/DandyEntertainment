const seenIds = new Set();
let initialized = false;

const config = {
  youtubeApiKey: process.env.YOUTUBE_API_KEY,
  playlistId: process.env.PLAYLIST_ID,
}

export async function getNewVideos() {
  const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${config.playlistId}&key=${config.youtubeApiKey}`;

  const res = await fetch(url);
  const data = await res.json();

  if (!data.items) return [];

  const newVideos = [];

  for (const item of data.items) {
    const videoId = item.snippet.resourceId.videoId;
    if (!initialized || !seenIds.has(videoId)) {
      if (initialized) {
        newVideos.push({
          id: videoId,
          title: item.snippet.title,
          url: `https://www.youtube.com/watch?v=${videoId}`
        });
      }
      seenIds.add(videoId);
    }
  }

  initialized = true;
  return newVideos;
}