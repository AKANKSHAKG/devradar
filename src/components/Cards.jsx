export function QuoteCard({ quote }) {
  if (!quote) return null;
  return (
    <div className="card quote-card">
      <span className="quote-mark">"</span>
      <p className="quote-text">{quote.content}</p>
      <div className="quote-author">— {quote.author}</div>
    </div>
  );
}

export function NewsCard({ news }) {
  if (!news?.length) return null;
  return (
    <div className="card">
      <div className="card-head"><span className="card-icon">📰</span><h3 className="card-title">Dev News</h3></div>
      <div className="news-list">
        {news.map((a, i) => (
          <a key={i} href={a.url} target="_blank" rel="noopener noreferrer" className="news-item">
            {a.image && <img src={a.image} alt="" className="news-img" onError={(e)=>{e.target.style.display="none"}} />}
            <div className="news-body">
              <span className="news-source">{a.source}</span>
              <p className="news-title">{a.title}</p>
              <span className="news-date">{a.publishedAt}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
