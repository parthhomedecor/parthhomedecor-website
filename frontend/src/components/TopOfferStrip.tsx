import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

export const TOP_OFFER_DISMISSED_KEY = "parth_top_offer_dismissed";

function isNewYearOfferPeriod() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const date = `${parts.find((part) => part.type === "year")?.value}-${parts.find((part) => part.type === "month")?.value}-${parts.find((part) => part.type === "day")?.value}`;
  return date >= "2027-01-01" && date <= "2027-01-07";
}

export function TopOfferStrip() {
  const [visible, setVisible] = useState(false);
  const [newYearOffer] = useState(isNewYearOfferPeriod);

  useEffect(() => {
    setVisible(window.sessionStorage.getItem(TOP_OFFER_DISMISSED_KEY) !== "1");
  }, []);

  const dismiss = () => {
    window.sessionStorage.setItem(TOP_OFFER_DISMISSED_KEY, "1");
    setVisible(false);
    window.dispatchEvent(new Event("parth-top-offer-visibility"));
  };

  if (!visible) return null;

  return (
    <>
      <div aria-hidden="true" className="h-9" />
      <div className="fixed inset-x-0 top-0 z-[70] flex h-9 items-center border-b border-[#C48B3B]/30 bg-[#14110F] px-3 text-[#F7F4EF] sm:px-4">
        {newYearOffer ? (
          <a
            href={`https://wa.me/917017237170?text=${encodeURIComponent("Hi Parth Home Decor, I would like to claim the New Year Offer (1–7 Jan) for PVC Wall Panels starting at ₹49/sq.ft and book a free site visit in Etawah.")}`}
            target="_blank"
            rel="noopener noreferrer"
            title="New Year Offer (1–7 Jan): PVC Wall Panels Starting ₹49/sq.ft* • Free Site Visit in Etawah → Claim on WhatsApp"
            className="min-w-0 flex-1 truncate text-center text-[10px] font-medium sm:text-xs"
          >
            <span className="sm:hidden">New Year Offer · PVC Panels from ₹49/sq.ft* · Free Site Visit → Claim on WhatsApp</span>
            <span className="hidden sm:inline">New Year Offer (1–7 Jan): PVC Wall Panels Starting ₹49/sq.ft* • Free Site Visit in Etawah → Claim on WhatsApp</span>
          </a>
        ) : (
          <Link
            to="/estimate"
            title="Free Doorstep Measurement in Etawah & Nearby Districts • Direct Showroom Wholesale Rates → Book Visit"
            className="min-w-0 flex-1 truncate text-center text-[10px] font-medium sm:text-xs"
          >
            <span className="sm:hidden">Free Doorstep Measurement · Direct Showroom Wholesale Rates → Book Visit</span>
            <span className="hidden sm:inline">Free Doorstep Measurement in Etawah &amp; Nearby Districts • Direct Showroom Wholesale Rates → Book Visit</span>
          </Link>
        )}
        <button type="button" onClick={dismiss} aria-label="Dismiss offer" className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#C48B3B] hover:bg-white/10">
          <X size={15} />
        </button>
      </div>
    </>
  );
}
