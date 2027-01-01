import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { LegalDisclosure } from "./LegalDisclosure";
import { ProjectConcierge } from "./ProjectConcierge";
import { OPEN_LEAD_QUOTE_MODAL_EVENT } from "../lib/events";

const STORAGE_KEY = "parth_lead_popup_seen";

export function LeadQuoteModal() {
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    window.sessionStorage.setItem(STORAGE_KEY, "true");
    setOpen(false);
  }, []);

  useEffect(() => {
    if (window.sessionStorage.getItem(STORAGE_KEY) === "true") return;

    let triggered = false;
    let timer: number;
    const showWelcome = () => {
      if (triggered || window.sessionStorage.getItem(STORAGE_KEY) === "true") return;
      triggered = true;
      window.clearTimeout(timer);
      setOpen(true);
    };
    const onScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight > 0 && window.scrollY >= scrollableHeight * 0.35) {
        showWelcome();
      }
    };

    timer = window.setTimeout(showWelcome, 10_000);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (open) window.sessionStorage.setItem(STORAGE_KEY, "true");
  }, [open]);

  useEffect(() => {
    const openFromOffer = () => {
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#14110F]/75 p-3 backdrop-blur-md sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Project concierge quotation form"
          onClick={(event) => {
            if (event.target === event.currentTarget) dismiss();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.8 }}
            className="relative max-h-[94dvh] w-full max-w-4xl overflow-y-auto rounded-2xl shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close quotation form"
              onClick={dismiss}
              className="absolute right-3 top-3 z-30 rounded-full border border-[#C48B3B]/50 bg-[#14110F] p-2 text-[#F7F4EF] transition hover:bg-[#8B4F1F]"
            >
              <X size={18} />
            </button>
            <ProjectConcierge onSubmitted={() => setOpen(false)} />
            <div className="bg-white px-4 py-3 sm:px-6">
              <LegalDisclosure className="text-center" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
