import Link from "next/link";

const NAV_LINKS = [
  { label: "Business AI", href: "/business-ai" },
  { label: "Leaderboard", href: "/", active: true },
  { label: "Resources", href: "/resources" },
  { label: "Newsletter", href: "/newsletter" },
];

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="brand">
        <span className="brand-mark">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 2 C7 2 3 6 3 11 C3 16 7 19 10 20 L9 22 L15 19 C18 17 21 14 21 11 C21 6 17 2 12 2 Z"
              fill="#0a0a0a"
            />
          </svg>
        </span>
        AIORBIT
      </Link>

      <nav className="nav">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={link.active ? "active" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <button type="button" className="btn btn-primary">
          <span>+</span> Submit Tool
        </button>
        <button type="button" className="btn btn-ghost">
          Log In
        </button>
      </div>
    </header>
  );
}
