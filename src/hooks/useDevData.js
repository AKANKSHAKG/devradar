import { useState, useCallback } from "react";
import { getUser, getRepos, getLanguages } from "../services/githubService";
import { getDevNews } from "../services/newsService";
import { getQuote } from "../services/quoteService";

const empty = { user: null, repos: [], languages: [], news: [], quote: null };

export function useDevData() {
  const [data, setData] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const fetchAll = useCallback(async (username) => {
    setLoading(true); setError(null); setSearched(true);
    try {
      const user = await getUser(username);
      const [repos, languages, news, quote] = await Promise.all([
        getRepos(username),
        getLanguages(username),
        getDevNews(),
        getQuote(),
      ]);
      setData({ user, repos, languages, news, quote });
    } catch (err) {
      if (err.response?.status === 404) setError(`GitHub user "${username}" not found.`);
      else if (err.response?.status === 403) setError("GitHub rate limit hit. Add a REACT_APP_GITHUB_TOKEN to your .env for higher limits.");
      else setError(err.message || "Something went wrong.");
    } finally { setLoading(false); }
  }, []);

  const reset = useCallback(() => { setData(empty); setSearched(false); setError(null); }, []);
  return { data, loading, error, searched, fetchAll, reset };
}
