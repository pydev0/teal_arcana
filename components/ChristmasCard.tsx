"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { ScrollReveal } from "./ScrollReveal";

// The card shows from 1st December until Twelfth Night (6th January), then hides itself.
function isFestiveSeason() {
  const d = new Date();
  const month = d.getMonth(); // 0 = Jan, 11 = Dec
  return month === 11 || (month === 0 && d.getDate() <= 6);
}

function newYear() {
  const d = new Date();
  return d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear();
}

const noopSubscribe = () => () => {};

// Fixed positions so the snow looks the same on every render.
const SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 4 + ((i * 7) % 6),
  duration: 9 + ((i * 5) % 8),
  delay: -((i * 3) % 12),
  opacity: 0.35 + ((i * 11) % 5) / 10,
}));

export default function ChristmasCard() {
  const show = useSyncExternalStore(noopSubscribe, isFestiveSeason, () => false);
  const year = useSyncExternalStore(noopSubscribe, newYear, () => null);

  if (!show) return null;

  return (
    <section id="christmas" className="relative py-20 overflow-hidden section-backdrop">
      <style>{`
        @keyframes xmasSnow {
          0%   { transform: translate3d(0, -20px, 0); }
          100% { transform: translate3d(30px, 720px, 0); }
        }
        @keyframes xmasTwinkle {
          0%, 100% { opacity: 0.4; }
          50%      { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-flake, .xmas-star { animation: none !important; }
        }
      `}</style>

      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 20,
              padding: "clamp(1.5rem, 4vw, 3rem)",
              background:
                "radial-gradient(ellipse at top, rgba(15,255,248,0.12), transparent 60%), linear-gradient(160deg, rgba(10,40,45,0.92), rgba(8,20,24,0.95))",
              border: "1px solid rgba(255,215,0,0.35)",
              boxShadow:
                "0 0 0 6px rgba(255,215,0,0.06), 0 20px 60px rgba(0,0,0,0.5), inset 0 0 40px rgba(15,255,248,0.06)",
            }}
          >
            {/* Falling snow */}
            <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
              {SNOWFLAKES.map((f, i) => (
                <span
                  key={i}
                  className="xmas-flake"
                  style={{
                    position: "absolute",
                    top: -20,
                    left: `${f.left}%`,
                    width: f.size,
                    height: f.size,
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    opacity: f.opacity,
                    filter: "blur(0.5px)",
                    animation: `xmasSnow ${f.duration}s linear ${f.delay}s infinite`,
                  }}
                />
              ))}
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 md:gap-12 items-center"
              style={{ position: "relative" }}
            >
              {/* Photo of Stacey */}
              <div style={{ position: "relative", maxWidth: 340, margin: "0 auto", width: "100%" }}>
                <div
                  style={{
                    background: "#FFF8E7",
                    padding: "12px 12px 44px",
                    borderRadius: 6,
                    transform: "rotate(-3deg)",
                    boxShadow: "0 14px 40px rgba(0,0,0,0.55)",
                  }}
                >
                  <Image
                    src="/about-1.jpeg"
                    alt="Stacey from Teal Arcana Tarot"
                    width={1200}
                    height={1600}
                    sizes="(max-width: 768px) 80vw, 340px"
                    style={{ width: "100%", height: "auto", display: "block", borderRadius: 3 }}
                  />
                  <p
                    className="font-display"
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 10,
                      textAlign: "center",
                      color: "#0B5E5B",
                      fontSize: "1rem",
                      textShadow: "none",
                    }}
                  >
                    🎄 Stacey 🎄
                  </p>
                </div>
                <span
                  aria-hidden
                  className="xmas-star"
                  style={{
                    position: "absolute",
                    top: -18,
                    right: -10,
                    fontSize: "2.2rem",
                    color: "var(--gold)",
                    animation: "xmasTwinkle 2.4s ease-in-out infinite",
                  }}
                >
                  ✦
                </span>
              </div>

              {/* Message */}
              <div style={{ textAlign: "center" }}>
                <p
                  style={{
                    fontSize: "0.75rem",
                    letterSpacing: "0.35em",
                    color: "var(--teal)",
                    textTransform: "uppercase",
                    marginBottom: "0.75rem",
                  }}
                >
                  ❄ Season&apos;s Greetings ❄
                </p>
                <h2
                  className="font-display"
                  style={{
                    fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
                    fontWeight: 700,
                    lineHeight: 1.1,
                    marginBottom: "1.25rem",
                  }}
                >
                  <span className="gold-gradient">Merry Christmas</span>
                  <br />
                  <span className="gradient-text" style={{ fontSize: "0.7em" }}>
                    &amp; a Happy New Year
                  </span>
                </h2>
                <p style={{ fontSize: "1.05rem", opacity: 0.92, maxWidth: 520, margin: "0 auto" }}>
                  Thank you to everyone who has sat down at my table this year, joined me at
                  a tarot night, and shared your stories with me. It has been a real privilege.
                </p>
                <p style={{ fontSize: "1.05rem", opacity: 0.92, maxWidth: 520, margin: "1rem auto 0" }}>
                  Wishing you and your loved ones a peaceful, magical Christmas, and a{" "}
                  {year ?? "New Year"} full of love, light and happy surprises.
                </p>
                <p
                  className="font-display"
                  style={{ marginTop: "1.5rem", fontSize: "1.3rem", color: "var(--gold)" }}
                >
                  With love, Stacey x
                </p>
                <p style={{ marginTop: "0.25rem", fontSize: "0.85rem", opacity: 0.7, letterSpacing: "0.1em" }}>
                  Teal Arcana Tarot
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
