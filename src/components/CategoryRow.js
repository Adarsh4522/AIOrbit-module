"use client";

const CATEGORIES = [
  "All",
  "Humanoid Robots",
  "Industrial",
  "Service",
  "Healthcare",
  "Educational",
  "Autonomous Mobile Robots",
  "Drones",
  "Companion",
  "Agricultural",
  "Research",
  "Multi-Agent",
  "Task-Specific",
  "Autonomous Navigation",
  "Reinforcement Learning",
  "Defence",
  "Warehouse",
];

export default function CategoryRow({ active, onChange }) {
  return (
    <div className="category-row">
      {CATEGORIES.map((category) => (
        <button
          type="button"
          key={category}
          className={`pill${active === category ? " active" : ""}`}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
