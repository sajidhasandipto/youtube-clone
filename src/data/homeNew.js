
export async function fetchHomeVideos(apiKey) {
  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&chart=mostPopular&maxResults=40&regionCode=US&key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const channelIds = data.items.map(item => item.snippet.channelId).join(',');
    const channelRes = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${channelIds}&key=${apiKey}`);
    const channelData = await channelRes.json();

    const channelIcons = {};
    channelData.items.forEach(ch => {
      channelIcons[ch.id] = ch.snippet.thumbnails.default.url;
    });

    
    return data.items.map(item => ({
      id: item.id, 
      title: item.snippet.title,
      thumbnailUrl: item.snippet.thumbnails.maxres?.url || item.snippet.thumbnails.high.url,
      duration: parseISO8601Duration(item.contentDetails.duration), 
      videoUrl: `https://www.youtube.com/watch?v=${item.id}`, 
      postedAt: new Date(item.snippet.publishedAt), 
      views: parseInt(item.statistics.viewCount),
      channel: {
        id: item.snippet.channelId, 
        name: item.snippet.channelTitle,
        profileUrl: channelIcons[item.snippet.channelId], 
      }
    }));
  } catch (error) {
    console.error("Error fetching YouTube data:", error);
    return [];
  }
}

function parseISO8601Duration(duration) {
  const regex = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/;
  const matches = duration.match(regex);
  const hours = parseInt(matches[1]) || 0;
  const minutes = parseInt(matches[2]) || 0;
  const seconds = parseInt(matches[3]) || 0;
  return hours * 3600 + minutes * 60 + seconds;
}

export async function fetchCategories(apiKey) {
  const url = `https://www.googleapis.com/youtube/v3/videoCategories?part=snippet&regionCode=US&key=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    
    const apiCategories = data.items.map(item => item.snippet.title);
    
    return ["All", ...apiCategories];
  } catch (error) {
    return console.log(error)
    
  }
}

