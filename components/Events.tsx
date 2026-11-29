"use client";

import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { useUpcomingEvents } from "@/lib/events";
import { WHATSAPP_NUMBER } from "./WhatsAppQR";

export default function Events() {
  const upcoming = useUpcomingEvents();

  return (
    <section id="events" className="relative py-20 overflow-hidden section-backdrop">
      {/* Background orb */}
      <div
        style={{
          position: "absolute",
          left: "-5%",
          top: "30%",
          width: 340,
          height: 340,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(11,191,187,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Label */}
        <ScrollReveal
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            marginBottom: "1.5rem",
          }}
        >
          <div style={{ height: 1, width: 30, background: "var(--teal)", opacity: 0.5 }} />
          <span
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.35em",
              color: "var(--teal)",
              textTransform: "uppercase",
            }}
          >
            Upcoming Events
          </span>
          <div style={{ height: 1, width: 30, background: "var(--teal)", opacity: 0.5 }} />
        </ScrollReveal>

        {/* Heading */}
        <ScrollReveal delay={0.1} style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Uttoxeter{" "}
            <span className="gradient-text">Tarot Nights</span>
          </h2>
        </ScrollReveal>

        {upcoming && upcoming.length === 0 && (
          <ScrollReveal delay={0.15} style={{ textAlign: "center" }}>
            <p style={{ color: "var(--gold)", fontSize: "1.05rem", letterSpacing: "0.05em" }}>
              New dates coming soon &nbsp;·&nbsp; Message to ask
            </p>
          </ScrollReveal>
        )}

        {/* Event posters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-[900px] mx-auto">
          {upcoming?.map((event, i) => (
            <ScrollReveal key={event.id} delay={0.15 + i * 0.08}>
              <div
                style={{
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <Image
                  src={event.poster.src}
                  alt={`Poster for ${event.title} at ${event.venue}, ${event.location} — ${event.displayDate}, ${event.time}${event.details ? ` — ${event.details}` : ""}`}
                  width={event.poster.width}
                  height={event.poster.height}
                  sizes="(max-width: 640px) 100vw, 450px"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
              <div style={{ textAlign: "center", marginTop: "1.25rem" }}>
                <p style={{ color: "var(--gold)", fontSize: "1.05rem", letterSpacing: "0.05em" }}>
                  {event.displayDate}
                </p>
                <p style={{ opacity: 0.8, fontSize: "0.95rem", marginTop: "0.35rem" }}>
                  {event.time} &nbsp;·&nbsp; {event.venue}, {event.location}
                </p>
                {event.details && (
                  <p style={{ opacity: 0.8, fontSize: "0.95rem", marginTop: "0.35rem" }}>
                    {event.details}
                  </p>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {upcoming && upcoming.length > 0 && (
          <ScrollReveal delay={0.3} style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Hi! I'd like to book for the ${upcoming
                  .map((e) => `${e.title} at ${e.venue} (${e.displayDate})`)
                  .join(" or ")} 🔮`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-teal inline-block"
            >
              Message to book
            </a>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
