"use client";

const TYPES = [
  { label: "New", icon: "✨", color: "#8b5cf6" },
  { label: "Tools", icon: "🔧", color: "#f59e0b" },
  { label: "Agents", icon: "🤖", color: "#ec4899" },
  { label: "Tasks", icon: "📋", color: "#06b6d4" },
  { label: "Companies", icon: "🏢", color: "#3b82f6" },
  { label: "News", icon: "📰", color: "#ef4444" },
  { label: "Videos", icon: "▶️", color: "#f43f5e" },
  { label: "Robots", icon: "🦾", color: "#22c55e" },
  { label: "Devices", icon: "📱", color: "#d946ef" },
  { label: "Models", icon: "🧠", color: "#6366f1" },
  { label: "Repositories", icon: "📦", color: "#14b8a6" },
  { label: "MCP", icon: "🔌", color: "#0ea5e9" },
  { label: "Personal", icon: "👤", color: "#a855f7" },
  { label: "Creativity", icon: "🎨", color: "#f97316" },
];

// This build only implements the Robots module. The other tabs are shown
// for visual parity with the full site, but are disabled/non-interactive:
// clicking them does nothing.
const ENABLED_TYPE = "Robots";

export default function TypeTabs({ active, onChange }) {
  return (
    <div className="type-tabs">
      {TYPES.map((type) => {
        const isEnabled = type.label === ENABLED_TYPE;
        return (
          <button
            type="button"
            key={type.label}
            aria-disabled={!isEnabled}
            className={`type-tab${active === type.label ? " active" : ""}${
              !isEnabled ? " disabled" : ""
            }`}
            onClick={() => {
              if (!isEnabled) return;
              onChange(type.label);
            }}
          >
            <span
              className="icon-dot"
              style={{
                background: `${type.color}26`,
                color: type.color,
              }}
            >
              {type.icon}
            </span>
            {type.label}
          </button>
        );
      })}
    </div>
  );
}