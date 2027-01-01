import { useEffect, useState } from "react";

export function ShowroomStatusPill({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const parts = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
      const minute = Number(parts.find((part) => part.type === "minute")?.value ?? "0");
      const minutes = hour * 60 + minute;
      setOpen(minutes >= 8 * 60 && minutes < 22 * 60);
    };
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold ${compact ? "text-[11px]" : ""} ${open ? "border-emerald-500/30 bg-emerald-50 text-emerald-800" : "border-amber-500/30 bg-amber-50 text-amber-900"}`}>
      <span className={`h-2 w-2 rounded-full ${open ? "animate-pulse bg-emerald-500" : "bg-amber-500"}`} />
      {open ? "Open Now · Till 10 PM" : "Opens 8 AM · WhatsApp 24×7"}
    </span>
  );
}
