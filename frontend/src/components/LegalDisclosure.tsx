import { Link } from "react-router-dom";

export function LegalDisclosure({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[10px] leading-relaxed text-neutral-500 ${className}`}>
      *T&amp;C Apply. Indicative/promotional rate only; exact terms &amp; final quotation are
      provided at the showroom after site inspection.{" "}
      <Link to="/terms-and-conditions" className="font-semibold text-[#8B4F1F] hover:underline">
        Read Terms &amp; Conditions
      </Link>
    </p>
  );
}
