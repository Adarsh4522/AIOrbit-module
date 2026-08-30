const CHIPS = [
  { label: "Trending", icon: "🔥" },
  { label: "Popular", icon: "⭐" },
  { label: "New", icon: "✨" },
  { label: "Free", icon: "🆓" },
  { label: "Top Rated", icon: "🏆" },
];

export default function Hero() {
  return (
    <section className="hero">
      <h1>The Home of Everything AI</h1>

      <div className="search-wrap">
        <div className="search-box">
          <span>🔍</span>
          <input type="text" placeholder="Search AI tools, models, companies..." />
          <span className="kbd">⌘K</span>
        </div>
      </div>

      <div className="chip-row">
        {CHIPS.map((chip) => (
          <button type="button" className="chip" key={chip.label}>
            <span>{chip.icon}</span> {chip.label}
          </button>
        ))}
      </div>
    </section>
  );
}
