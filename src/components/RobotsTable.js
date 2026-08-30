import Link from "next/link";

export default function RobotsTable({ robots }) {
  return (
    <section className="table-section">
      <div className="table-wrap">
        <table className="robot-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Company</th>
              <th>Country</th>
              <th>Availability</th>
              <th>Price</th>
              <th>Release Date</th>
            </tr>
          </thead>
          <tbody>
            {robots.map((robot) => (
              <tr key={robot.slug}>
                <td>
                  <Link href={`/robots/${robot.slug}`} className="name-cell">
                    <span className="avatar">{robot.initial}</span>
                    <span className="name-text">
                      <span className="name">{robot.name}</span>
                      <span className="sub">{robot.tagline}</span>
                    </span>
                  </Link>
                </td>
                <td>
                  <span className="tag">{robot.category}</span>
                </td>
                <td className="dim">{robot.company}</td>
                <td className="dim">{robot.country}</td>
                <td>
                  <span className={`status ${robot.availabilityTone}`}>
                    {robot.availability}
                  </span>
                </td>
                <td className="dim">{robot.price ?? "—"}</td>
                <td className="faint">{robot.releaseDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
