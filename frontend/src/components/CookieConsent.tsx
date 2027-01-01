import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!window.localStorage.getItem("parth_cookie_consent"));
  }, []);

  const choose = (value: "accepted" | "declined") => {
    window.localStorage.setItem("parth_cookie_consent", value);
    setVisible(false);
  };

  if (!visible) return null;
  return (
    <div className="fixed bottom-20 left-3 right-3 z-[75] flex max-w-md items-center gap-3 rounded-xl border border-[#C48B3B]/30 bg-[#14110F]/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur md:bottom-3 md:left-3 md:right-auto">
      <p className="min-w-0 flex-1 text-xs leading-snug">
        Cookies help improve your visit.{" "}
        <Link to="/privacy-policy" className="underline decoration-[#C48B3B]">Privacy</Link>
      </p>
      <div className="flex shrink-0 gap-2">
        <button type="button" onClick={() => choose("accepted")} className="rounded-full bg-[#C48B3B] px-3 py-1.5 text-xs font-bold text-[#14110F]">Accept</button>
        <button type="button" onClick={() => choose("declined")} className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold text-white">Decline</button>
      </div>
    </div>
  );
}
