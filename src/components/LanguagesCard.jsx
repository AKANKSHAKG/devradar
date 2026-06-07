const COLORS = ["#58a6ff","#3fb950","#ffa657","#bc8cff","#f85149","#79c0ff","#56d364"];

export default function LanguagesCard({ languages }) {
  if (!languages?.length) return null;
  const max = languages[0].count;
  return (
    <div className="card">
      <div className="card-head"><span className="card-icon">💻</span><h3 className="card-title">Top Languages</h3></div>
      <div className="langs">
        {languages.map((l, i) => (
          <div key={l.lang} className="lang-row">
            <div className="lang-info">
              <span className="lang-name">{l.lang}</span>
              <span style={{ color: "var(--text2)", fontSize: "12px" }}>{l.count} repos</span>
            </div>
            <div className="lang-bar-bg">
              <div className="lang-bar" style={{ width: `${(l.count / max) * 100}%`, background: COLORS[i % COLORS.length] }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
