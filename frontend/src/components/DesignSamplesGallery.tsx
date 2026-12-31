import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import samples from "virtual:design-samples";

const INITIAL_SAMPLE_COUNT = 16;
const SAMPLE_PAGE_SIZE = 16;

const sampleNumber = (index: number) => String(index + 1).padStart(2, "0");

export function DesignSamplesGallery() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_SAMPLE_COUNT);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const closeOrNavigate = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedIndex((current) =>
          current === null ? null : (current - 1 + samples.length) % samples.length,
        );
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % samples.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOrNavigate);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOrNavigate);
    };
  }, [selectedIndex]);

  const currentSample =
    selectedIndex === null ? null : samples[selectedIndex] ?? null;
  const currentNumber =
    selectedIndex === null ? null : sampleNumber(selectedIndex);
  const quotationUrl =
    selectedIndex === null
      ? ""
      : `https://wa.me/917017237170?text=${encodeURIComponent(
          `Hi Parth Home Decor, I liked Design Sample #${sampleNumber(selectedIndex)} from your website. Please share the rate and quotation for this design.`,
        )}`;

  return (
    <section className="bg-white py-14 md:py-20" aria-labelledby="design-samples-title">
      <div className="container-luxury">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B4F1F]">
            Parth Home Decor
          </span>
          <h2
            id="design-samples-title"
            className="mt-3 font-sans text-3xl font-bold text-[#1F1916] md:text-4xl"
          >
            Explore Design Samples by Parth Home Decor
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5148] md:text-base">
            Choose any design sample you love and get an instant quotation on WhatsApp.
          </p>
        </div>

        {samples.length > 0 ? (
          <>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {samples.slice(0, visibleCount).map((src, index) => (
                <motion.button
                  key={src}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Open design sample #${sampleNumber(index)}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E8E3DD] bg-[#FAF4EC] text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B4F1F]"
                >
                  <img
                    src={src}
                    alt={`Parth Home Decor design sample #${sampleNumber(index)}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold tracking-wide text-[#1F1916] shadow sm:text-xs">
                    Sample #{sampleNumber(index)}
                  </span>
                </motion.button>
              ))}
            </div>

            {visibleCount < samples.length && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((count) =>
                      Math.min(count + SAMPLE_PAGE_SIZE, samples.length),
                    )
                  }
                  className="rounded-full border border-[#8B4F1F] px-6 py-3 text-sm font-semibold text-[#8B4F1F] transition hover:bg-[#8B4F1F] hover:text-white"
                >
                  Load More Samples
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="mt-8 text-center text-sm text-[#5C5148]">
            Design samples are being added. Please check back soon.
          </p>
        )}
      </div>

      <AnimatePresence>
        {currentSample && selectedIndex !== null && currentNumber && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1F1916]/95 p-4 pb-20 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Design sample ${currentNumber} of ${samples.length}`}
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedIndex(null);
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close design sample"
              className="absolute right-4 top-4 z-10 rounded-full border border-white/30 bg-[#1F1916]/60 p-3 text-white transition hover:bg-white/15 sm:right-6 sm:top-6"
            >
              <X size={22} />
            </button>

            <div className="flex max-h-full w-full max-w-6xl flex-col items-center gap-4">
              <img
                src={currentSample}
                alt={`Parth Home Decor design sample #${currentNumber}`}
                loading="lazy"
                decoding="async"
                className="max-h-[calc(100dvh-14rem)] max-w-full rounded-xl object-contain shadow-2xl"
              />
              <p className="text-sm font-semibold text-white">
                Sample #{currentNumber} of {samples.length}
              </p>
              <div className="flex w-full flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + samples.length) % samples.length)
                  }
                  className="rounded-full border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  ◀ Prev
                </button>
                <a
                  href={quotationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#16A34A] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#15803D]"
                >
                  Get Quotation for Sample #{currentNumber} on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % samples.length)}
                  className="rounded-full border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Next ▶
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
