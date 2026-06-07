export default function ProfileCard({ user }) {
  if (!user) return null;
  const metas = [
    user.location && { icon: "📍", text: user.location },
    user.company && { icon: "🏢", text: user.company },
    user.blog && { icon: "🔗", text: user.blog },
    { icon: "📅", text: `Joined ${user.created_at}` },
  ].filter(Boolean);

  return (
    <div className="card profile-card">
      <div className="profile-top">
        <img src={user.avatar} alt={user.name} className="avatar" />
        <div className="profile-info">
          <div className="profile-name">{user.name}</div>
          <div className="profile-login">@{user.login}</div>
          {user.bio && <p className="profile-bio">{user.bio}</p>}
        </div>
      </div>
      <div className="profile-meta">
        {metas.map((m, i) => (
          <span key={i} className="meta-item">{m.icon} {m.text}</span>
        ))}
      </div>
      <div className="profile-stats">
        <div className="stat-box"><div className="stat-num">{user.public_repos}</div><div className="stat-lbl">Repos</div></div>
        <div className="stat-box"><div className="stat-num">{user.followers}</div><div className="stat-lbl">Followers</div></div>
        <div className="stat-box"><div className="stat-num">{user.following}</div><div className="stat-lbl">Following</div></div>
      </div>
      <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="profile-link">
        View on GitHub →
      </a>
    </div>
  );
}
