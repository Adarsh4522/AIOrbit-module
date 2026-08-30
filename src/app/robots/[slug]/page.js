import Link from "next/link";
import { headers } from "next/headers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getRobotBySlug } from "@/data/robots";

// Fetch through the API route (/api/robots/[slug]) rather than reading
// the data module directly, so this page exercises the same HTTP path
// a real client would use.
async function fetchRobot(slug) {
  const hdrs = await headers();
  const host = hdrs.get("host");
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";

  try {
    const res = await fetch(`${protocol}://${host}/api/robots/${slug}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.robot;
  } catch {
    // Fall back to direct data access if the network fetch fails
    // (e.g. during certain build/prerender scenarios).
    return getRobotBySlug(slug);
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const robot = getRobotBySlug(slug);
  return {
    title: robot ? `${robot.name} — AIORBIT` : "Robot not found — AIORBIT",
  };
}

export default async function RobotDetailPage({ params }) {
  const { slug } = await params;
  const robot = await fetchRobot(slug);

  return (
    <>
      <Header />
      <main className="detail-wrap">
        {robot && (

        <div className="breadcrumb">
          <Link href="/">Leaderboard</Link> / <Link href="/">Robots</Link> /{" "}
          { robot.name}
        </div>
        )}

        {!robot ? (
          <div className="not-found">
            <svg
              className="not-found-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="5" y="9" width="14" height="10" rx="2" />
              <path d="M9 9V7a3 3 0 0 1 6 0v2" />
              <path d="M9 13h.01" />
              <path d="M15 13h.01" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
            </svg>
           <h2>Robot not found</h2>
<p>The robot you&apos;re looking for doesn&apos;t exist or has been removed.</p>
<Link href="/" className="back-link">
  ← Back to Robots
</Link>
</div>
        ) : (
          <>
            <div className="detail-head">
              <span className="detail-avatar">{robot.initial}</span>
              <div>
                <h1>{robot.name}</h1>
                <div className="sub">{robot.tagline}</div>
              </div>
            </div>

            <div className="detail-grid">
              <div className="detail-card">
                <div className="label">CATEGORY</div>
                <div className="value">{robot.category}</div>
              </div>
              <div className="detail-card">
                <div className="label">COMPANY</div>
                <div className="value">{robot.company}</div>
              </div>
              <div className="detail-card">
                <div className="label">COUNTRY</div>
                <div className="value">{robot.country}</div>
              </div>
              <div className="detail-card">
                <div className="label">AVAILABILITY</div>
                <div className="value">{robot.availability}</div>
              </div>
              <div className="detail-card">
                <div className="label">PRICE</div>
                <div className="value">{robot.price ?? "—"}</div>
              </div>
              <div className="detail-card">
                <div className="label">RELEASE DATE</div>
                <div className="value">{robot.releaseDate}</div>
              </div>
            </div>

            <p className="detail-desc">{robot.description}</p>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
