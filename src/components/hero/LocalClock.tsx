"use client";

import { useEffect, useState } from "react";

function formatIstTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function LocalClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(formatIstTime(new Date()));
    const intervalId = window.setInterval(() => {
      setTime(formatIstTime(new Date()));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <span
      suppressHydrationWarning
      className="font-mono text-xs uppercase tracking-[0.18em] tabular-nums text-[#f2f5ff]/85"
    >
      LOCAL/ {time ?? "--:--:--"}
    </span>
  );
}
