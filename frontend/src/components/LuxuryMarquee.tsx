const newYearOfferStart = "2027-01-01";
const newYearOfferEnd = "2027-01-07";

const homeItems = [
  "PVC & WPC WALL PANELS",
  "FLUTED PANELS",
  "UV MARBLE SHEETS",
  "MODULAR KITCHENS",
  "DESIGNER FALSE CEILINGS",
  "COB & PROFILE LIGHTS",
  "1–3 DAY MAKEOVER",
  "360+ 5.0★ GOOGLE REVIEWS",
  "DIRECT WHOLESALE RATES",
];

const productItems = [
  "100% WATERPROOF",
  "TERMITE-PROOF",
  "ZERO DUST INSTALLATION",
  "60+ SHOWROOM SHADES",
  "DIRECT WHOLESALE",
  "PAN-INDIA DISPATCH",
];

function getIstOfferDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  return `${parts.find((part) => part.type === "year")?.value}-${parts.find((part) => part.type === "month")?.value}-${parts.find((part) => part.type === "day")?.value}`;
}

export function LuxuryMarquee({ variant = "home" }: { variant?: "home" | "products" }) {
  const items = variant === "home" ? homeItems : productItems;
  const dark = variant === "home";
  const istDate = getIstOfferDate();
  const newYearOffer = istDate >= newYearOfferStart && istDate <= newYearOfferEnd;
  const offerText = newYearOffer
    ? "New Year Offer (1–7 Jan): PVC Wall Panels Starting ₹49/sq.ft* • Claim on WhatsApp"
    : "Free Doorstep Measurement in Etawah & Nearby Districts • Direct Wholesale Rates";
  const offerMessage = newYearOffer
    ? "Hi Parth Home Decor, I would like to claim the New Year Offer (1–7 Jan) for PVC Wall Panels starting at ₹49/sq.ft."
    : "Hi Parth Home Decor, I would like to book a free doorstep measurement in Etawah or a nearby district.";

  return (
    <div
      className={`overflow-hidden ${dark ? "bg-[#14110F] text-[#F7F4EF]" : "bg-[#F7F4EF] text-[#8B4F1F]"}`}
      aria-label={dark ? "Parth Home Decor services and offers" : "Product benefits"}
    >
      {dark && (
        <a
          href={`https://wa.me/917017237170?text=${encodeURIComponent(offerMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block border-b border-[#C48B3B]/25 px-4 py-2 text-center text-[10px] font-medium leading-relaxed text-[#F7F4EF] sm:text-xs"
        >
          {offerText}
        </a>
      )}
      <div className="animate-marquee flex w-max items-center py-3.5">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center whitespace-nowrap px-4 text-[10px] font-semibold tracking-[0.16em] sm:px-6 sm:text-xs">
                {item}
                <span aria-hidden="true" className={`ml-8 text-base ${dark ? "text-[#C48B3B]" : "text-[#8B4F1F]"}`}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
