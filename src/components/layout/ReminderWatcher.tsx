"use client";
import { useEffect } from "react";

/** While the app is open, fires a browser notification at the reminder time (once per day). */
export default function ReminderWatcher() {
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    let cfg: { enabled: boolean; time: string } = { enabled: false, time: "09:00" };
    fetch("/api/settings").then((r) => r.ok ? r.json() : null).then((s) => {
      if (s) cfg = { enabled: !!s.dailyReminderEnabled, time: s.dailyReminderTime || "09:00" };
    }).catch(() => {});
    timer = setInterval(() => {
      if (!cfg.enabled || typeof Notification === "undefined" || Notification.permission !== "granted") return;
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const key = "ce-reminded-" + now.toDateString();
      if (hhmm >= cfg.time && !localStorage.getItem(key)) {
        localStorage.setItem(key, "1");
        new Notification("Curiosity Engine", { body: "Today's fascinating thing is waiting." });
      }
    }, 30000);
    return () => clearInterval(timer);
  }, []);
  return null;
}
