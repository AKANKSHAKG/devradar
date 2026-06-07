import "./App.css";
import { useState } from "react";
import { useDevData } from "./hooks/useDevData";
import ProfileCard from "./components/ProfileCard";
import ReposCard from "./components/ReposCard";
import LanguagesCard from "./components/LanguagesCard";
import { QuoteCard, NewsCard } from "./components/Cards";

function App() {
  const { data, loading, error, searched, fetchAll, reset } = useDevData();
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (input.trim()) fetchAll(input.trim());
  }

  return (
    <div className="app">
      <header className={`hero ${searched ? "hero-compact" : ""}`}>
        <div className="hero-inner">
          {!searched ? (
            <>
              <div className="hero-badge"><span className="hero-dot" />DevRadar — GitHub Intelligence</div>
              <h1 className="hero-title">Explore any<br /><span>GitHub profile</span></h1>
              <p className="hero-sub">Repos, languages, stats & dev news — all in one dashboard.</p>
              <form onSubmit={handleSubmit} style={{width:"100%"}}>
                <div className="search-wrap">
                  <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Enter a GitHub username…" className="search-input" autoFocus />
                  <button type="submit" disabled={loading||!input.trim()} className="search-btn">{loading?"Loading…":"Search"}</button>
                </div>
              </form>
            </>
          ) : (
            <>
              <div className="compact-logo" onClick={reset}>{"<DevRadar />"}</div>
              <form onSubmit={handleSubmit} style={{flex:1}}>
                <div className="search-wrap">
                  <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Search another username…" className="search-input" />
                  <button type="submit" disabled={loading||!input.trim()} className="search-btn">{loading?"Loading…":"Search"}</button>
                  <button type="button" onClick={()=>{setInput("");reset();}} className="reset-btn">✕</button>
                </div>
              </form>
            </>
          )}
        </div>
      </header>

      {error && (
        <div className="error-banner">
          <span>⚠ {error}</span>
          <button onClick={reset} className="error-dismiss">✕</button>
        </div>
      )}

      {!searched && !loading && (
        <div className="suggestions">
          <p className="suggestions-label">Try these profiles</p>
          <div className="chips">
            {["torvalds","gaearon","sindresorhus","tj","yyx990803"].map(u=>(
              <button key={u} onClick={()=>{setInput(u);fetchAll(u);}} className="chip">@{u}</button>
            ))}
          </div>
        </div>
      )}

      {!loading && searched && !error && (
        <main className="main">
          <div className="grid">
            <div className="col">
              <ProfileCard user={data.user} />
              <ReposCard repos={data.repos} />
            </div>
            <div className="col">
              <LanguagesCard languages={data.languages} />
              <QuoteCard quote={data.quote} />
              <NewsCard news={data.news} />
            </div>
          </div>
        </main>
      )}

      <footer className="footer">DevRadar · Powered by GitHub API · NewsAPI · Quotable</footer>
    </div>
  );
}
export default App;
