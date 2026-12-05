"use client";

import { useEffect, useState } from "react";

function getTorontoMinutes() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const hour = Number(parts.find((part) => part.type === "hour")?.value);
  const minute = Number(parts.find((part) => part.type === "minute")?.value);
  return hour * 60 + minute;
}

export default function OpeningStatus() {
  const [isOpen, setIsOpen] = useState(null);

  useEffect(() => {
    const updateStatus = () => {
      const currentMinutes = getTorontoMinutes();
      setIsOpen(currentMinutes >= 8 * 60 && currentMinutes < 23 * 60);
    };

    updateStatus();
    const timer = window.setInterval(updateStatus, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span role="status" aria-live="polite" className="inline-flex min-h-8 items-center rounded-full bg-[#f7e7d7] px-3 py-1 text-xs font-bold text-[#78352f]">
      {isOpen === null ? (
        "Checking hours…"
      ) : (
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${isOpen ? "bg-[#c84e46]" : "bg-slate-400"}`} />
          {isOpen ? "Open now · closes at 11:00 PM" : "Closed now · opens at 8:00 AM"}
        </span>
      )}
    </span>
  );
}
