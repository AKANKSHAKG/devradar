import axios from "axios";
const KEY = process.env.REACT_APP_NEWS_KEY;

export async function getDevNews() {
  try {
    const res = await axios.get("https://newsapi.org/v2/everything", {
      params: { q: "programming developer technology", language: "en", sortBy: "publishedAt", pageSize: 4, apiKey: KEY },
    });
    return res.data.articles
      .filter((a) => a.title !== "[Removed]" && a.urlToImage)
      .slice(0, 4)
      .map((a) => ({ title: a.title, source: a.source.name, url: a.url, image: a.urlToImage, publishedAt: new Date(a.publishedAt).toLocaleDateString() }));
  } catch { return []; }
}
