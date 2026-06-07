const LANG_COLORS = { JavaScript:"#f1e05a", TypeScript:"#2b7489", Python:"#3572A5", Java:"#b07219", "C++":"#f34b7d", Go:"#00ADD8", Rust:"#dea584", Ruby:"#701516", "C#":"#178600", HTML:"#e34c26", CSS:"#563d7c" };

export default function ReposCard({ repos }) {
  if (!repos?.length) return null;
  return (
    <div className="card">
      <div className="card-head"><span className="card-icon">📦</span><h3 className="card-title">Top Repositories</h3></div>
      <div className="repos-grid">
        {repos.map((r) => (
          <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" className="repo-card">
            <div className="repo-name">{r.name}</div>
            {r.description && <div className="repo-desc">{r.description}</div>}
            <div className="repo-meta">
              {r.language && (
                <span className="repo-lang">
                  <span className="lang-dot" style={{ background: LANG_COLORS[r.language] || "#58a6ff" }} />
                  {r.language}
                </span>
              )}
              <span>⭐ {r.stars}</span>
              <span>🍴 {r.forks}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
