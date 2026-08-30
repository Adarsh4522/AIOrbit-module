"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TypeTabs from "@/components/TypeTabs";
import CategoryRow from "@/components/CategoryRow";
import RobotsTable from "@/components/RobotsTable";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [robots, setRobots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeType, setActiveType] = useState("Robots");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  useEffect(() => {
    let cancelled = false;

    async function loadRobots() {
      try {
        setLoading(true);
        const res = await fetch("/api/robots");
        if (!res.ok) throw new Error("Failed to load robots");
        const data = await res.json();
        if (!cancelled) setRobots(data.robots);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadRobots();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredRobots = robots
    .filter((robot) => {
      if (activeCategory === "All") return true;
      const normalized = activeCategory.toLowerCase();
      return (
        robot.category.toLowerCase().includes(normalized) ||
        normalized.includes(robot.category.toLowerCase())
      );
    })
    .sort((a, b) => {
      if (sortBy === "Newest") return b.releaseDate.localeCompare(a.releaseDate);
      if (sortBy === "Oldest") return a.releaseDate.localeCompare(b.releaseDate);
      if (sortBy === "Name (A-Z)") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <>
      <Header />
      <Hero />

      <div className="controls-row">
        <span>Sort by</span>
        <select
          className="select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option>Newest</option>
          <option>Oldest</option>
          <option>Name (A-Z)</option>
        </select>
      </div>

      <TypeTabs active={activeType} onChange={setActiveType} />
      <CategoryRow active={activeCategory} onChange={setActiveCategory} />

      {loading && <p style={{ textAlign: "center", padding: 40 }}>Loading robots…</p>}
      {error && (
        <p style={{ textAlign: "center", padding: 40, color: "#ef4444" }}>
          {error}
        </p>
      )}
      {!loading && !error && <RobotsTable robots={filteredRobots} />}

      <Footer />
    </>
  );
}
