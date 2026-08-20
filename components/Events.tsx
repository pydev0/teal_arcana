"use client";

import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";

const landscapePhotos = [
  { src: "/events/event1.jpeg", width: 1600, height: 1200 },
  { src: "/events/event2.jpeg", width: 1600, height: 1200 },
];

const portraitPhotos = [
  { src: "/events/event3.jpeg", width: 738, height: 1600 },
  { src: "/events/event4.jpeg", width: 738, height: 1600 },
];

export default function Events() {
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
            Upcoming Event
          </span>
          <div style={{ height: 1, width: 30, background: "var(--teal)", opacity: 0.5 }} />
        </ScrollReveal>

        {/* Heading */}
        <ScrollReveal delay={0.1} style={{ textAlign: "center", marginBottom: "1rem" }}>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Ye Olde Talbot{" "}
            <span className="gradient-text">Tarot Night</span>
          </h2>
        </ScrollReveal>

        {/* Details */}
        <ScrollReveal delay={0.15} style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p style={{ color: "var(--gold)", fontSize: "1.05rem", letterSpacing: "0.05em" }}>
            26th August &nbsp;·&nbsp; Message to book a slot
          </p>
        </ScrollReveal>

        {/* Landscape photos row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {landscapePhotos.map((photo, i) => (
            <ScrollReveal key={photo.src} delay={0.1 + i * 0.08}>
              <div
                style={{
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <Image
                  src={photo.src}
                  alt={`Ye Olde Talbot Tarot Night photo ${i + 1}`}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Portrait photos row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[700px] mx-auto">
          {portraitPhotos.map((photo, i) => (
            <ScrollReveal key={photo.src} delay={0.2 + i * 0.08}>
              <div
                style={{
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <Image
                  src={photo.src}
                  alt={`Ye Olde Talbot Tarot Night photo ${i + 3}`}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 640px) 50vw, 350px"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
