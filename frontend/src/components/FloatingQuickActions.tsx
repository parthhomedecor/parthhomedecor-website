import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export function FloatingQuickActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 400);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-[40] hidden flex-col items-center gap-2.5 md:flex">
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8DDD0] bg-white text-[#8B4F1F] shadow-lg transition hover:bg-[#FAF4EC]"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href="https://wa.me/917017237170"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Showroom on WhatsApp"
        className="group relative isolate flex h-11 w-11 items-center justify-center rounded-full bg-[#1E8E4E] text-white shadow-xl transition hover:bg-[#187640]"
      >
        <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#1E8E4E]/50 motion-reduce:animate-none" />
        <MessageCircle size={23} className="relative z-10" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-[#1F1916] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition group-hover:opacity-100">
          Chat with Showroom
        </span>
      </a>
    </div>
  );
}
