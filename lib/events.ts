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
  /** Optional extra line, e.g. ticket price and what's included. */
  details?: string;
  note: string;
  poster: { src: string; width: number; height: number };
}

// Add, edit or remove events here — the banner and events section both read this list.
export const events: TarotEvent[] = [
  {
    id: "three-tuns-2026-12-01",
    date: "2026-12-01",
    title: "Tarot Night",
    venue: "The Three Tuns",
    location: "Cheadle Road, Uttoxeter",
    displayDate: "Tuesday 1st December 2026",
    time: "5pm onwards, earlier requests from 4pm",
    note: "Message to book",
    poster: { src: "/events/tarot1dec.jpeg", width: 960, height: 1600 },
  },
  {
    id: "golf-club-2026-12-05",
    date: "2026-12-05",
    title: "Tapas & Tarot Night",
    venue: "Uttoxeter Golf Club",
    location: "Wood Lane, Uttoxeter",
    displayDate: "Saturday 5th December 2026",
    time: "7pm",
    details: "£20 a ticket, includes a welcome Prosecco, a tarot talk and readings around the tables",
    note: "Message to book",
    poster: { src: "/events/tarot5dec.jpeg", width: 1200, height: 1600 },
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
