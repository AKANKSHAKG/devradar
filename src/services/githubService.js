import axios from "axios";

const BASE = "https://api.github.com";
const headers = process.env.REACT_APP_GITHUB_TOKEN
  ? { Authorization: `token ${process.env.REACT_APP_GITHUB_TOKEN}` }
  : {};

export async function getUser(username) {
  const res = await axios.get(`${BASE}/users/${username}`, { headers });
  const u = res.data;
  return {
    login: u.login,
    name: u.name || u.login,
    avatar: u.avatar_url,
    bio: u.bio,
    location: u.location,
    company: u.company,
    blog: u.blog,
    followers: u.followers,
    following: u.following,
    public_repos: u.public_repos,
    created_at: new Date(u.created_at).getFullYear(),
    html_url: u.html_url,
  };
}

export async function getRepos(username) {
  const res = await axios.get(`${BASE}/users/${username}/repos`, {
    headers,
    params: { sort: "stars", per_page: 6 },
  });
  return res.data.map((r) => ({
    name: r.name,
    description: r.description,
    stars: r.stargazers_count,
    forks: r.forks_count,
    language: r.language,
    url: r.html_url,
    updated: new Date(r.updated_at).toLocaleDateString(),
  }));
}

export async function getLanguages(username) {
  const repos = await axios.get(`${BASE}/users/${username}/repos`, {
    headers,
    params: { per_page: 30 },
  });
  const langCount = {};
  repos.data.forEach((r) => {
    if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
  });
  return Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([lang, count]) => ({ lang, count }));
}
