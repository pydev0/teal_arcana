"use client";

import { useUpcomingEvents } from "@/lib/events";

const divider = " ✦ ";

export default function EventBanner() {
  const upcoming = useUpcomingEvents();

  if (upcoming && upcoming.length === 0) return null;

  const entries = (upcoming ?? []).map(
    (e) =>
      [`${e.title} at ${e.venue}, ${e.location}`, e.displayDate, e.time, e.details, e.note]
        .filter(Boolean)
        .join(" — ")
  );
  const repeated = Array.from({ length: Math.ceil(6 / Math.max(entries.length, 1)) }, () => entries).flat();
  const doubled = [...repeated, ...repeated];

  return (
    <div
      style={{
        width: "100%",
        overflow: "hidden",
        background: "rgba(0,0,0,0.35)",
        borderTop: "1px solid rgba(11,191,187,0.15)",
        borderBottom: "1px solid rgba(11,191,187,0.15)",
        padding: "0.65rem 0",
        minHeight: "calc(0.95rem * 1.75 + 1.3rem)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        className="marquee-left"
        style={{
          display: "flex",
          width: "max-content",
          gap: 0,
          animationDuration: "75s",
        }}
      >
        {doubled.map((text, i) => (
          <span
            key={i}
            style={{
              whiteSpace: "nowrap",
              fontSize: "0.95rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--gold)",
              flexShrink: 0,
            }}
          >
            {text}
            <span style={{ color: "var(--teal)", margin: "0 1.2em" }}>
              {divider}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
