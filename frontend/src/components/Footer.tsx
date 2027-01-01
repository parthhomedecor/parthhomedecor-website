import { Link } from "react-router-dom";
import { useState } from "react";
import { Clock, Copy, Instagram, Mail, MapPin, Navigation, Phone, Youtube } from "lucide-react";
import { ShowroomStatusPill } from "./ShowroomStatusPill";
import { CopyToast } from "./CopyToast";

const logoAsset = "/images/logo_new.png";

const mapUrl =
  "https://maps.google.com/maps?q=26.7891,79.0241&t=&z=15&ie=UTF8&iwloc=&output=embed";
const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=26.7891,79.0241";

export function Footer() {
  const [copied, setCopied] = useState("");
  const copyText = async (text: string, label: string) => {
    await navigator.clipboard?.writeText(text);
    setCopied(label);
    window.setTimeout(() => setCopied(""), 2500);
  };
  return (
    <>
    <footer className="border-t border-[#E7E5E4] bg-white px-0 pb-20 text-[#1F1916] md:pb-0">
      <div className="container-luxury grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1fr_1fr_260px] lg:gap-16">
        <div>
          <div className="inline-flex rounded-xl bg-[#FAF4EC] p-2">
            <img src={logoAsset} alt="Parth Home Decor" className="h-16 w-16 object-contain" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#5C5148]">
            Practical wall panels, false ceilings and selective lighting for fast, durable interiors.
          </p>
          <h4 className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#8B4F1F]">Showroom</h4>
          <ul className="mt-4 space-y-4 text-sm text-[#5C5148]">
            <li className="flex gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-[#8B4F1F]" />
              <span>NH-19 Service Road, Near Bharthana Chauraha, Etawah, Uttar Pradesh 206001</span>
              <button type="button" aria-label="Copy showroom address" onClick={() => copyText("NH-19 Service Road, Near Bharthana Chauraha, Etawah, Uttar Pradesh 206001", "Address")} className="shrink-0 text-[#8B4F1F]"><Copy size={15} /></button>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={17} className="shrink-0 text-[#8B4F1F]" />
              <span className="whitespace-nowrap">
                <a href="tel:+917017237170" className="hover:text-[#8B4F1F]">+91 7017237170</a>
                <button type="button" aria-label="Copy phone number" onClick={() => copyText("+91 7017237170", "Phone")} className="ml-2 inline-flex align-middle text-[#8B4F1F]"><Copy size={15} /></button>
              </span>
            </li>
            <li className="flex min-w-0 items-center gap-3">
              <Mail size={17} className="shrink-0 text-[#8B4F1F]" />
              <a href="mailto:parthhomedecoretawah@gmail.com" className="min-w-0 break-all leading-relaxed hover:text-[#8B4F1F]">
                parthhomedecoretawah@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock size={17} className="shrink-0 text-[#8B4F1F]" />
              <span className="whitespace-nowrap"><ShowroomStatusPill compact /></span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B4F1F]">Quick Links</h4>
          <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#5C5148]">
            <Link to="/about" className="hover:text-[#8B4F1F]">Company Profile</Link>
            <Link to="/faqs" className="hover:text-[#8B4F1F]">FAQs</Link>
            <Link to="/services" className="hover:text-[#8B4F1F]">Explore 66 Designs</Link>
            <Link to="/contact" className="hover:text-[#8B4F1F]">Free Consultation</Link>
            <Link to="/products" className="hover:text-[#8B4F1F]">Wall &amp; Ceiling</Link>
            <Link to="/design-ideas" className="hover:text-[#8B4F1F]">Design Ideas</Link>
          </div>
          <div className="mt-6 space-y-3">
            <a
              href="https://www.instagram.com/parthhomedecor.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8DDD0] px-4 py-2.5 text-sm font-semibold text-[#8B4F1F] transition hover:bg-[#FAF4EC]"
            >
              <Instagram size={17} /> @parthhomedecor.in
            </a>
            <a
              href="https://www.youtube.com/@parthhomedecoretawah"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8DDD0] px-4 py-2.5 text-sm font-semibold text-[#8B4F1F] transition hover:bg-[#FAF4EC]"
            >
              <Youtube size={17} /> @parthhomedecoretawah
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Parth+Home+Decor%2C+Near+Bharthana+Chauraha%2C+Etawah%2C+Uttar+Pradesh+206001"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-2 rounded-full border border-[#E8DDD0] px-4 py-2.5 text-sm font-semibold text-[#8B4F1F] transition hover:bg-[#FAF4EC]"
            >
              <MapPin size={17} /> 360+ 5★ Google Reviews
            </a>
          </div>
        </div>

        <div className="lg:pr-16 lg:pb-16">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B4F1F]">Showroom Map</h4>
          <iframe
            src={mapUrl}
            title="Parth Home Decor showroom map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-5 h-[210px] w-full max-w-[260px] rounded-lg border border-[#E8E3DD] bg-white"
          />
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#8B4F1F] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#8B4F1F] transition hover:bg-[#8B4F1F] hover:text-white"
          >
            <Navigation size={14} /> Get Directions
          </a>
        </div>
      </div>
      <div className="border-t border-[#E8E3DD]">
        <div className="container-luxury py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-[#5C5148] md:justify-start">
            <Link to="/terms-and-conditions" className="hover:text-[#8B4F1F]">Terms &amp; Conditions</Link>
            <span aria-hidden="true">|</span>
            <Link to="/privacy-policy" className="hover:text-[#8B4F1F]">Privacy Policy</Link>
            <span aria-hidden="true">|</span>
            <Link to="/refund-cancellation-policy" className="hover:text-[#8B4F1F]">Refund &amp; Cancellation Policy</Link>
          </div>
          <div className="mt-3 flex flex-col gap-2 text-xs uppercase tracking-[0.14em] text-[#5C5148] md:flex-row md:justify-between">
            <span>© 2026–2027 Parth Home Decor (Parth Traders). All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
    <CopyToast visible={Boolean(copied)} label={copied} />
    </>
  );
}
