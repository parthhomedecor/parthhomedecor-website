import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { LegalDisclosure } from "./LegalDisclosure";
import { OPEN_LEAD_QUOTE_MODAL_EVENT } from "../lib/events";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const STORAGE_KEY = "parth_lead_popup_seen";

export function LeadQuoteModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    requirement: "Wall & Ceiling Makeover",
    city: "",
  });

  const dismiss = useCallback(() => {
    window.sessionStorage.setItem(STORAGE_KEY, "true");
    setOpen(false);
  }, []);

  useEffect(() => {
    if (window.sessionStorage.getItem(STORAGE_KEY) === "true") return;

    let triggered = false;
    const showWelcome = () => {
      if (triggered || window.sessionStorage.getItem(STORAGE_KEY) === "true") return;
      triggered = true;
      window.sessionStorage.setItem(STORAGE_KEY, "true");
      setOpen(true);
    };
    const onScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight > 0 && window.scrollY >= scrollableHeight * 0.35) {
        showWelcome();
      }
    };

    const timer = window.setTimeout(showWelcome, 10_000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const openFromOffer = () => {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
      setOpen(true);
    };
    window.addEventListener(OPEN_LEAD_QUOTE_MODAL_EVENT, openFromOffer);
    return () => window.removeEventListener(OPEN_LEAD_QUOTE_MODAL_EVENT, openFromOffer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [dismiss, open]);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = `Hi Parth Home Decor, I would like a free quotation.\nName: ${form.name}\nMobile: ${form.mobile}\nRequirement: ${form.requirement}\nCity: ${form.city}`;
    window.sessionStorage.setItem(STORAGE_KEY, "true");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-quote-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) dismiss();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.8 }}
            className="relative w-full max-w-lg rounded-2xl border border-[#E8E3DD] bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="Close quotation form"
              onClick={dismiss}
              className="absolute right-4 top-4 rounded-full border border-[#E8E3DD] p-2 text-[#1F1916] transition hover:bg-[#FAF4EC]"
            >
              <X size={18} />
            </button>
            <img
              src="/images/logo_new.png"
              alt="Parth Home Decor"
              className="mb-3 h-16 w-16 rounded-lg bg-[#FAF4EC] object-contain p-1"
            />
            <h2
              id="lead-quote-title"
              className="mt-3 pr-10 font-display text-3xl leading-tight text-[#1F1916]"
            >
              Get Free Quotation on WhatsApp
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C5148]">
              Share a few details and our team will help with your requirement.
            </p>
            <form onSubmit={submit} data-analytics-whatsapp className="mt-6 grid gap-3 sm:grid-cols-2">
              <input
                autoFocus
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="Name"
                autoComplete="name"
                className="min-w-0 rounded-xl border border-[#D9D3CD] px-4 py-3 text-sm text-[#1F1916] outline-none focus:border-[#8B4F1F]"
              />
              <input
                required
                value={form.mobile}
                onChange={(event) => setForm({ ...form, mobile: event.target.value })}
                placeholder="Mobile Number"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className="min-w-0 rounded-xl border border-[#D9D3CD] px-4 py-3 text-sm text-[#1F1916] outline-none focus:border-[#8B4F1F]"
              />
              <select
                value={form.requirement}
                onChange={(event) => setForm({ ...form, requirement: event.target.value })}
                className="min-w-0 rounded-xl border border-[#D9D3CD] bg-white px-4 py-3 text-sm text-[#1F1916] outline-none focus:border-[#8B4F1F] sm:col-span-2"
              >
                {[
                  "Wall & Ceiling Makeover",
                  "Modular Kitchen",
                  "Modular Wardrobe",
                  "Hardware & Designer Lighting",
                  "Complete Home Interiors",
                ].map((requirement) => (
                  <option key={requirement}>{requirement}</option>
                ))}
              </select>
              <input
                required
                value={form.city}
                onChange={(event) => setForm({ ...form, city: event.target.value })}
                placeholder="City"
                autoComplete="address-level2"
                className="min-w-0 rounded-xl border border-[#D9D3CD] px-4 py-3 text-sm text-[#1F1916] outline-none focus:border-[#8B4F1F] sm:col-span-2"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#8B4F1F] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#6E3D16] sm:col-span-2"
              >
                Get Free Quotation on WhatsApp
              </button>
            </form>
            <LegalDisclosure className="mt-4 text-center" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
