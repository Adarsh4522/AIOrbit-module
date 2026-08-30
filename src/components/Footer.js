"use client";
import Link from "next/link";

const COLUMNS = [
  {
    title: "EXPLORE",
    links: [
      { label: "AI Tools", href: "/tools" },
      { label: "AI Agents", href: "/agents" },
      { label: "AI Models", href: "/models" },
      { label: "AI Companies", href: "/companies" },
      { label: "AI Devices", href: "/devices" },
      { label: "AI Robots", href: "/robots" },
    ],
  },
  {
    title: "DISCOVER",
    links: [
      { label: "AI News", href: "/news" },
      { label: "AI Videos", href: "/videos" },
      { label: "AI Trends", href: "/trends" },
      { label: "AI Comparisons", href: "/comparisons" },
      { label: "Leaderboard", href: "/" },
    ],
  },
  {
    title: "ECOSYSTEM",
    links: [
      { label: "Repositories", href: "/repositories" },
      { label: "MCP", href: "/mcp" },
      { label: "Tasks", href: "/tasks" },
      { label: "Submit AI", href: "/submit" },
      { label: "Advertise", href: "/advertise" },
    ],
  },
  {
    title: "AI ORBIT",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

const SOCIALS = [
  { label: "X", href: "https://x.com" },
  { label: "in", href: "https://linkedin.com" },
  { label: "ig", href: "https://instagram.com" },
  { label: "yt", href: "https://youtube.com" },
  { label: "dc", href: "https://discord.com" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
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
          <p className="footer-tagline">The Home of Everything AI.</p>
          <p className="footer-desc">
            Discover the tools, companies, and technologies shaping the
            global AI ecosystem.
          </p>
          <div className="social-row">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-cols">
          {COLUMNS.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 AI Orbit. All rights reserved.</span>
        <button
          type="button"
          className="back-to-top"
          onClick={() =>
            typeof window !== "undefined" &&
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          aria-label="Back to top"
        >
          ↑
        </button>
      </div>
    </footer>
  );
}
