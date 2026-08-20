"use client";

const event = {
  name: "Ye Olde Talbot Tarot Night",
  date: "26th August",
  note: "Message to book a slot",
};

const entry = `${event.name} — ${event.date} — ${event.note}`;
const divider = " ✦ ";
const repeated = Array.from({ length: 12 }, () => entry);

export default function EventBanner() {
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
          animationDuration: "60s",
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
