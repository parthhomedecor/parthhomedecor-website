import { useEffect, useState } from "react";
import { X } from "lucide-react";

const showroomHighlights = [
  "Free Site Visit Available · Etawah",
  "WPC TV Wall Estimates · Bharthana",
  "False Ceiling & LED Consultations · Saifai",
  "Modular Kitchen Consultations · Auraiya",
];

export function LocalActivityToast() {
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let activated = false;
    let cycleTimer = 0;
    let hideTimer = 0;
    const show = () => {
      setIndex((current) => (current + 1) % showroomHighlights.length);
      setActive(true);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setActive(false), 4500);
    };
    const activate = () => {
      if (activated || !window.localStorage.getItem("parth_cookie_consent")) return;
      activated = true;
      cycleTimer = window.setInterval(show, 28_000);
    };
    activate();
    const consentCheck = window.setInterval(activate, 1000);
    return () => {
      window.clearInterval(consentCheck);
      window.clearInterval(cycleTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!active) return null;
  return (
    <div className="animate-toast-enter fixed bottom-4 left-4 z-[55] hidden max-w-[min(360px,calc(100vw-32px))] items-center gap-3 rounded-xl border border-[#C48B3B]/35 bg-[#14110F]/95 px-4 py-3 text-xs text-[#F7F4EF] shadow-xl backdrop-blur lg:flex">
      <span className="h-2 w-2 shrink-0 rounded-full bg-[#C48B3B]" />
      <span className="min-w-0 flex-1">{showroomHighlights[index]}</span>
      <button type="button" aria-label="Dismiss showroom highlight" onClick={() => setActive(false)} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#C48B3B] hover:bg-white/10">
        <X size={14} />
      </button>
    </div>
  );
}
