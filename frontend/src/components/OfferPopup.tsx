import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { LegalDisclosure } from "./LegalDisclosure";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export function OfferPopup() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [requirement, setRequirement] = useState("PVC Wall Panels");

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const message = `New Year 2027 Offer inquiry\nName: ${name}\nPhone: ${phone}\nCity: ${city}\nRequirement: ${requirement}`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1916]/35 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="New Year 2027 offer"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            className="relative w-full max-w-lg rounded-lg border border-[#E8E3DD] bg-white p-6 shadow-[0_28px_80px_-24px_rgba(31,25,22,.35)] md:p-8"
          >
            <button
              type="button"
              aria-label="Close offer"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 rounded-full border border-[#E8E3DD] p-2 text-[#1F1916] transition hover:bg-[#FAF4EC]"
            >
              <X size={18} />
            </button>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B4F1F]">
              Limited Offer
            </span>
            <h2 className="mt-4 pr-8 font-display text-3xl leading-tight text-[#1F1916]">
              Unlock ₹49/sq.ft* PVC Panel Offer &amp; Free Site Visit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5148]">
              Fill your details and continue on WhatsApp for a quick offer check.
            </p>
            <form onSubmit={submit} data-analytics-whatsapp className="mt-6 grid gap-3 sm:grid-cols-2">
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className="rounded-md border border-[#D9D3CD] px-4 py-3 text-sm outline-none focus:border-[#8B4F1F]"
              />
              <input
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone number"
                inputMode="tel"
                className="rounded-md border border-[#D9D3CD] px-4 py-3 text-sm outline-none focus:border-[#8B4F1F]"
              />
              <input
                required
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="City"
                className="rounded-md border border-[#D9D3CD] px-4 py-3 text-sm outline-none focus:border-[#8B4F1F]"
              />
              <select
                value={requirement}
                onChange={(event) => setRequirement(event.target.value)}
                className="rounded-md border border-[#D9D3CD] bg-white px-4 py-3 text-sm outline-none focus:border-[#8B4F1F]"
              >
                <option>PVC Wall Panels</option>
                <option>False Ceiling</option>
                <option>Wall Panels + Ceiling</option>
                <option>Selective Lighting</option>
                <option>Free Site Visit</option>
              </select>
              <button
                type="submit"
                className="sm:col-span-2 rounded-md bg-[#1F1916] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#6E3D16]"
              >
                Unlock Offer on WhatsApp
              </button>
            </form>
            <LegalDisclosure className="mt-4 text-center" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
