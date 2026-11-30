"use client";

import { useEffect, useState } from "react";

export interface Countdown {
  ready: boolean;
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function useCountdown(endsAt: string): Countdown {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) {
    return { ready: false, expired: false, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = Math.max(0, new Date(endsAt).getTime() - now);
  const total = Math.floor(diff / 1000);

  return {
    ready: true,
    expired: diff === 0,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}