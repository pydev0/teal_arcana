"use client";

import { useMemo, useSyncExternalStore } from "react";

export interface TarotEvent {
  id: string;
  /** ISO date (YYYY-MM-DD). The event is hidden from the day after this date. */
  date: string;
  title: string;
  venue: string;
  location: string;
  displayDate: string;
  time: string;
  note: string;
  poster: { src: string; width: number; height: number };
}

// Add, edit or remove events here — the banner and events section both read this list.
export const events: TarotEvent[] = [
  {
    id: "talbot-2026-10-14",
    date: "2026-10-14",
    title: "Tarot Night",
    venue: "Ye Olde Talbot",
    location: "Market Place, Uttoxeter",
    displayDate: "Wednesday 14th October 2026",
    time: "5pm onwards, earlier requests from 4pm",
    note: "Message to book",
    poster: { src: "/events/tarot14.jpeg", width: 1080, height: 1501 },
  },
  {
    id: "talbot-2026-11-12",
    date: "2026-11-12",
    title: "Tarot Night",
    venue: "Ye Olde Talbot",
    location: "Market Place, Uttoxeter",
    displayDate: "Thursday 12th November 2026",
    time: "5pm onwards, earlier requests from 4pm",
    note: "Message to book",
    poster: { src: "/events/tarot12.jpeg", width: 1200, height: 1600 },
  },
];

function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const noopSubscribe = () => () => {};

/**
 * Returns upcoming events, or null during server render and hydration. The
 * date check runs only in the browser so server and first client render match
 * (no hydration mismatch), and the result isn't frozen at build time.
 */
export function useUpcomingEvents(): TarotEvent[] | null {
  const today = useSyncExternalStore(noopSubscribe, todayISO, () => null);

  return useMemo(
    () => (today === null ? null : events.filter((e) => e.date >= today)),
    [today]
  );
}
