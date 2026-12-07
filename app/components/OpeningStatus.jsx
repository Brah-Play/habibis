"use client";

import { useEffect, useState } from "react";

function getTorontoTime() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const weekday = parts.find((part) => part.type === "weekday")?.value;
  const hour = Number(parts.find((part) => part.type === "hour")?.value);
  const minute = Number(parts.find((part) => part.type === "minute")?.value);
  return { weekday, minutes: hour * 60 + minute };
}

export default function OpeningStatus() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const updateStatus = () => {
      const { weekday, minutes } = getTorontoTime();
      const weekdayIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[weekday] ?? 0;
      const weekend = weekdayIndex === 0 || weekdayIndex === 6;
      const openingMinutes = weekend ? 10 * 60 : 18 * 60;
      const closingMinutes = 21 * 60;
      const isOpen = minutes >= openingMinutes && minutes < closingMinutes;
      let nextOpening = null;

      if (!isOpen) {
        let daysUntilOpen = minutes < openingMinutes ? 0 : 1;
        const nextDayIndex = (weekdayIndex + daysUntilOpen) % 7;
        const nextDayIsWeekend = nextDayIndex === 0 || nextDayIndex === 6;
        const nextOpeningMinutes = nextDayIsWeekend ? 10 * 60 : 18 * 60;
        const nextOpeningTime = nextOpeningMinutes === 10 * 60 ? "10:00 AM" : "6:00 PM";
        const dayLabel = daysUntilOpen === 0 ? "today" : daysUntilOpen === 1 ? "tomorrow" : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][nextDayIndex];
        nextOpening = `opens ${dayLabel} at ${nextOpeningTime}`;
      }

      setStatus({ isOpen, nextOpening });
    };

    updateStatus();
    const timer = window.setInterval(updateStatus, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span role="status" aria-live="polite" className="inline-flex min-h-8 items-center rounded-full bg-[#f7e7d7] px-3 py-1 text-xs font-bold text-[#78352f]">
      {status === null ? (
        "Checking hours…"
      ) : (
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${status.isOpen ? "bg-[#c84e46]" : "bg-slate-400"}`} />
          {status.isOpen ? "Open now · closes at 9:00 PM" : `Closed now · ${status.nextOpening}`}
        </span>
      )}
    </span>
  );
}
