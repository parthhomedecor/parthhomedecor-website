import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Clock3, Copy, Ruler, Share2, ShieldCheck, X } from "lucide-react";
import samples, { type SampleCategory } from "virtual:design-samples";
import { trackEvent } from "../utils/analytics";

const INITIAL_SAMPLE_COUNT = 16;
const SAMPLE_PAGE_SIZE = 16;
const SHORTLIST_STORAGE_KEY = "parth-shortlisted-design-samples-v2";

const sampleNumber = (index: number) => String(index + 1).padStart(2, "0");
const readShortlist = () => {
  const stored = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
  if (!stored) return [];
  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed)) return [];
  return [...new Set(
    parsed.filter(
      (item): item is number =>
        typeof item === "number" &&
        Number.isInteger(item) &&
        item >= 0 &&
        item < samples.length,
    ),
  )].sort((a, b) => a - b);
};

const categories: Array<"All" | SampleCategory> = [
  "All",
  "Wall Panels (WPC / PVC)",
  "TV Units",
  "False Ceiling",
  "Mosaic & Tiles",
  "Full Rooms",
];

function getSampleDetails(filename: string, index: number) {
  const name = filename.toLowerCase();
  const has = (...keywords: string[]) => keywords.some((keyword) => name.includes(keyword));
  const isSoffit = has("soffit");
  const isCeiling = has("ceiling", "celling") || isSoffit;
  const isTv = has("tv");
  const isMosaic = has("mosaic", "mosec", "tile");
  const isRoom = has("room");
  const isKitchen = has("kitchen");
  const isWardrobe = has("wardrobe");
  const isWpc = has("wpc");
  const isPvc = has("pvc");
  const isFluted = has("fluted", "flute");
  const isUv = has("uv");
  const isCharcoal = has("charcoal");
  const isPuStone = has("pu-stone", "pu stone", "moon", "rock");
  const isWallpaper = has("wallpaper", "mural");
  const isLighting = has("light", "led", "cob", "jhoomar");

  let title = "Parth Home Decor Design";
  let look = "Warm Contemporary";
  let size = "12 × 10 ft Feature Wall";

  if (isTv) {
    title = isWpc && isUv
      ? "WPC & UV Marble TV Unit"
      : isWpc
        ? "Fluted WPC TV Unit Feature Wall"
        : "TV Unit Feature Wall";
    look = isWpc && isUv ? "Walnut Fluting & Marble Finish" : "Custom TV Feature Wall";
  } else if (isCeiling) {
    title = "Designer False Ceiling";
    look = has("fluted", "slat", "wood") ? "Warm Slatted Ceiling" : "Modern Cove-Lit Ceiling";
    size = "10 × 10 ft Ceiling Area";
  } else if (isMosaic) {
    title = "Mosaic & Tile Accent Design";
    look = "Marble Mosaic & Trim Finish";
    size = "8 × 10 ft Accent Area";
  } else if (isKitchen) {
    title = "Modular Kitchen Design";
    look = "Warm Contemporary Kitchen";
    size = "8 ft Standard Kitchen Run";
  } else if (isWardrobe) {
    title = "Modular Wardrobe Design";
    look = "Tailored Storage Finish";
    size = "7 ft Standard Wardrobe Height";
  } else if (isPuStone) {
    title = "PU Stone Feature Wall";
    look = "Textured Stone Finish";
  } else if (isWallpaper) {
    title = "Wallpaper Accent Design";
    look = "Decorative Wallcovering";
  } else if (isRoom) {
    title = "Full Room Interior";
    look = "Warm Contemporary Room";
    size = has("room sample-1")
      ? "12 × 12 ft Bedroom / Master Room"
      : "14 × 12 ft Living Room";
  } else if (isWpc || isPvc || isFluted || isCharcoal || isUv || has("wall")) {
    title = isWpc
      ? "WPC Fluted Wall Panel Design"
      : isPvc
        ? "PVC Wall Panel Design"
        : isUv
          ? "UV Marble Feature Wall"
          : isCharcoal
            ? "Charcoal Accent Wall"
            : isFluted
              ? "Fluted Panel Feature Wall"
              : "Wall Panel Feature Design";
    look = isWpc ? "Fluted Wood Accent" : isUv ? "Marble & Gold Finish" : "Textured Accent Wall";
  }

  const materials: string[] = [];
  if (isCeiling) {
    if (isSoffit) {
      materials.push('PVC soffit: 10" & 12" × 10 ft, 5–8 mm; fluted balcony and ceiling cladding.');
    } else {
      materials.push('PVC panels: 10" & 12" × 10 ft, 5–10 mm; Standard, Super Heavy, Golden Line, Matte and Wooden finishes.');
      materials.push('WPC louvers: 6" & 6.5" × 9.5 ft; 17 / 23 / 24 mm profiles.');
    }
    materials.push("Cove & COB spotlight cutouts", "Warm 3000K LED profile lighting");
  } else if (isMosaic) {
    materials.push('Glass mosaic / acrylic mirror tiles: 12" × 12" (300 × 300 mm).');
    materials.push("Self-adhesive Gold, Silver and Rose-Gold finishes; Golden T/U/L Patti edging.");
  } else if (isKitchen) {
    materials.push("16.75 mm / 18 mm HDHMR & BWP board options.");
    materials.push("Acrylic or Matte Laminate finishes; Fluted Glass and Soft-Close Hardware options.");
  } else if (isWardrobe) {
    materials.push("16.75 mm / 18 mm HDHMR & BWP board options.");
    materials.push("Acrylic or Matte Laminate finishes; Fluted Glass and Soft-Close Hardware options.");
  } else if (isRoom) {
    materials.push('PVC: 10" / 12" × 10 ft (5–10 mm); Fluted: 10" / 12" × 10 ft (10–16 mm).');
    materials.push('WPC: 6" / 6.5" × 9.5 ft (17 / 23 / 24 mm); Pencil, Dual-Tone, Walnut and Teak options.');
    materials.push("UV sheet: 4 × 8 ft (3–4 mm); UV roll: 4 × 10 ft (1.8–3 mm).");
    materials.push('Charcoal: 5" / 5.5" profiles and 8×2 / 8×4 ft sheets; PU Stone and Warm 3000K lighting options.');
  } else {
    if (isWpc) {
      materials.push('WPC louvers: 6" & 6.5" × 9.5 ft; 17 / 23 / 24 mm. Pencil, Dual-Tone, Walnut and Teak options.');
    }
    if (isUv) {
      materials.push("UV sheet: 4 × 8 ft (32 sq.ft), 3–4 mm; UV roll: 4 × 10 ft (40 sq.ft), 1.8–3 mm.");
    }
    if (isCharcoal) {
      materials.push('Charcoal: 5" & 5.5" × 8 / 9.5 ft, 10–12 mm; 8×2 ft / 8×4 ft sheets.');
      materials.push("Solid Charcoal, Matte, Metallic and Wood Rib finishes.");
    }
    if (isPvc) {
      materials.push('PVC panels: 10" & 12" × 10 ft, 5–10 mm; Standard, Super Heavy, Hotstamp Golden Line, Matte and Wooden finishes.');
    }
    if (isFluted) {
      materials.push('Fluted panels: 10" & 12" × 10 ft, 10–16 mm; 5-Line, 7-Line, Golden Line, Black Line, Matte and Wood textures.');
    }
    if (isPuStone) {
      materials.push("PU Stone: 2 × 4 ft (8 sq.ft); 20–50 mm 3D Rock / Moon Stone or 5 mm flexible panels.");
    }
    if (isWallpaper) {
      materials.push('Wallpaper: 21" × 10 m (~57 sq.ft / roll), Non-Woven, washable Vinyl or custom 3D mural.');
    }
    if (isLighting) {
      materials.push("Warm 3000K / Neutral / Cool LED profiles, COB spotlights and decorative lights; All-India dispatch.");
    }
    if (isTv) materials.push("Warm 3000K LED profile strip");
    if (isPvc || isWpc) materials.push("Waterproof & Termite-Resistant Finish");
    if (materials.length === 0) materials.push("Custom Wall Panel Finish", "Coordinated Trim & Edging");
  }

  return {
    title: `${title} — Sample #${sampleNumber(index)}`,
    look,
    size,
    materials: materials.slice(0, 4),
  };
}

export function DesignSamplesGallery() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_SAMPLE_COUNT);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<"All" | SampleCategory>("All");
  const [shortlisted, setShortlisted] = useState<number[]>(readShortlist);
  const [shareFeedback, setShareFeedback] = useState("");
  const filteredSamples = useMemo(
    () =>
      samples
        .map((sample, index) => ({ sample, index }))
        .filter(
          ({ sample }) =>
            activeCategory === "All" || sample.categories.includes(activeCategory),
        ),
    [activeCategory],
  );
  const modalPosition = filteredSamples.findIndex(({ index }) => index === selectedIndex);

  useEffect(() => {
    window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlisted));
  }, [shortlisted]);

  useEffect(() => {
    const sharedSample = Number(new URLSearchParams(window.location.search).get("sample"));
    if (Number.isInteger(sharedSample) && sharedSample > 0 && sharedSample <= samples.length) {
      setSelectedIndex(sharedSample - 1);
    }
  }, []);

  useEffect(() => {
    if (!shareFeedback) return;
    const timeout = window.setTimeout(() => setShareFeedback(""), 2400);
    return () => window.clearTimeout(timeout);
  }, [shareFeedback]);

  const updateSampleUrl = (index: number | null) => {
    const url = new URL(window.location.href);
    if (index === null) url.searchParams.delete("sample");
    else url.searchParams.set("sample", sampleNumber(index));
    window.history.replaceState(window.history.state, "", url);
  };

  const openSample = (index: number) => {
    setSelectedIndex(index);
    updateSampleUrl(index);
  };

  const closeSample = () => {
    setSelectedIndex(null);
    updateSampleUrl(null);
  };

  const navigateSample = (direction: -1 | 1) => {
    if (filteredSamples.length < 1) return;
    const position = modalPosition < 0 ? 0 : modalPosition;
    const next = filteredSamples[(position + direction + filteredSamples.length) % filteredSamples.length];
    openSample(next.index);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const closeOrNavigate = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSample();
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateSample(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateSample(1);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOrNavigate);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOrNavigate);
    };
  }, [filteredSamples, modalPosition, selectedIndex]);

  const currentSample =
    selectedIndex === null ? null : samples[selectedIndex] ?? null;
  const currentNumber =
    selectedIndex === null ? null : sampleNumber(selectedIndex);
  const currentDetails =
    selectedIndex === null || !currentSample
      ? null
      : getSampleDetails(currentSample.filename, selectedIndex);
  const currentCategory = currentSample?.categories[0] ?? "Design Sample";
  const quotationUrl =
    selectedIndex === null || !currentDetails
      ? ""
      : `https://wa.me/917017237170?text=${encodeURIComponent(
          `Hi Parth Home Decor, I would like a free quote for ${currentDetails.title}.\nCategory: ${currentCategory}\nKey materials: ${currentDetails.materials.join(", ")}.`,
        )}`;
  const shareCurrentSample = async () => {
    if (!currentDetails || selectedIndex === null) return;
    const url = new URL(window.location.href);
    url.searchParams.set("sample", sampleNumber(selectedIndex));
    const data = {
      title: currentDetails.title,
      text: `Explore this ${currentCategory} design by Parth Home Decor.`,
      url: url.toString(),
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        setShareFeedback("Design shared");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(data.url);
      setShareFeedback("Design link copied");
    } catch {
      setShareFeedback("Unable to copy the design link");
    }
  };
  const toggleShortlist = (index: number) => {
    const action = shortlisted.includes(index) ? "remove" : "add";
    trackEvent("sample_shortlist", {
      source_page: window.location.pathname,
      action,
      sample_number: index + 1,
    });
    setShortlisted((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index].sort((a, b) => a - b),
    );
  };
  const shortlistUrl =
    `https://wa.me/917017237170?text=${encodeURIComponent(
      `Hi Parth Home Decor, please share quotations for these shortlisted designs: ${shortlisted
        .map((index) => `Sample #${sampleNumber(index)}`)
        .join(", ")}.`,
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
            <div className="mt-8 flex flex-wrap justify-center gap-2" aria-label="Filter design samples">
              {categories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setActiveCategory(category);
                      setVisibleCount(INITIAL_SAMPLE_COUNT);
                      closeSample();
                    }}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-[#8B4F1F] bg-[#8B4F1F] text-white"
                        : "border-[#E8DDD0] bg-white text-[#5C5148] hover:border-[#8B4F1F] hover:text-[#8B4F1F]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-center text-xs font-semibold text-[#5C5148]" aria-live="polite">
              {shortlisted.length} {shortlisted.length === 1 ? "Design" : "Designs"} Shortlisted
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filteredSamples.slice(0, visibleCount).map(({ sample, index }) => {
                const isShortlisted = shortlisted.includes(index);
                return (
                <motion.article
                  key={sample.src}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="group gold-corner-reveal relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E8E3DD] bg-[#FAF4EC] text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#C48B3B]/60 hover:shadow-[0_10px_30px_-8px_rgba(196,139,59,0.28)]"
                >
                  <button
                    type="button"
                    onClick={() => openSample(index)}
                    aria-label={`Open design sample #${sampleNumber(index)}${
                      sample.featured ? ", HD Featured" : ""
                    }`}
                    className="absolute inset-0 h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B4F1F]"
                  >
                    <img
                      src={sample.src}
                      alt={`Parth Home Decor design sample #${sampleNumber(index)}${
                        sample.categories.length
                          ? `: ${sample.categories.join(", ")}`
                          : ""
                      }`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-white/95 px-3 py-1 text-xs font-bold tracking-wide text-[#1F1916] shadow sm:text-xs">
                      Sample #{sampleNumber(index)}
                    </span>
                    {sample.featured && (
                      <span className="absolute right-12 top-2 rounded-full bg-[#F5D08A] px-2.5 py-1 text-xs font-bold text-[#1F1916] shadow sm:text-xs">
                        HD Featured
                      </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 flex flex-wrap gap-1 bg-gradient-to-t from-[#1F1916]/80 to-transparent px-2 pb-2 pt-7">
                      {(sample.categories.length ? sample.categories : ["Design Sample"]).map(
                        (category) => (
                          <span
                            key={category}
                            className="rounded-full bg-white/95 px-2 py-1 text-xs font-semibold leading-none text-[#1F1916] sm:text-xs"
                          >
                            {category}
                          </span>
                        ),
                      )}
                    </span>
                  </button>
                  <span className="tap-to-zoom pointer-events-none absolute right-3 top-12 z-10 rounded-full border border-[#C48B3B]/50 bg-[#14110F]/85 px-2.5 py-1 text-[9px] font-semibold text-[#F7F4EF]">Tap to Zoom</span>
                  <button
                    type="button"
                    aria-pressed={isShortlisted}
                    aria-label={`${isShortlisted ? "Remove" : "Add"} sample #${sampleNumber(index)} ${isShortlisted ? "from" : "to"} shortlist`}
                    onClick={() => toggleShortlist(index)}
                    className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/95 text-lg shadow-md transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B4F1F]"
                  >
                    {isShortlisted ? "❤️" : "♡"}
                  </button>
                </motion.article>
                );
              })}
            </div>

            {visibleCount < filteredSamples.length && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((count) =>
                      Math.min(count + SAMPLE_PAGE_SIZE, filteredSamples.length),
                    )
                  }
                  className="rounded-full border border-[#8B4F1F] px-6 py-3 text-sm font-semibold text-[#8B4F1F] transition hover:bg-[#8B4F1F] hover:text-white"
                >
                  Load More Samples (Showing {Math.min(visibleCount, filteredSamples.length)} of {filteredSamples.length})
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
        {currentSample && selectedIndex !== null && currentNumber && currentDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1F1916]/90 p-2 pb-20 backdrop-blur-sm sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-label={currentDetails.title}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeSample();
            }}
          >
            <button
              type="button"
              onClick={closeSample}
              aria-label="Close design sample"
              className="absolute right-4 top-4 z-20 rounded-full border border-white/50 bg-[#1F1916]/85 p-3 text-white transition hover:bg-[#5C4033] sm:right-7 sm:top-7"
            >
              <X size={22} />
            </button>

            <div className="flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#E8DDD0] bg-[#FAF4EC] shadow-2xl">
              <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[3fr_2fr] lg:overflow-hidden">
                <div className="flex min-h-[58vh] flex-col border-b border-[#E8DDD0] bg-white p-3 sm:p-5 lg:min-h-0 lg:border-b-0 lg:border-r">
                  <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-[#E8DDD0] bg-[#FAF4EC]">
                    <img
                      src={currentSample.src}
                      alt={currentDetails.title}
                      decoding="async"
                      className="max-h-[54vh] w-full object-contain lg:max-h-[calc(78vh-7rem)]"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-[#E8DDD0] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#5C4033] shadow-sm">
                      {currentCategory}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {([-1, 1] as const).map((direction) => {
                      const adjacentPosition =
                        (modalPosition + direction + filteredSamples.length) % filteredSamples.length;
                      const adjacent = filteredSamples[adjacentPosition];
                      const adjacentNumber = sampleNumber(adjacent.index);
                      return (
                        <button
                          key={direction}
                          type="button"
                          onClick={() => openSample(adjacent.index)}
                          className="flex min-w-0 items-center gap-2 rounded-xl border border-[#E8DDD0] bg-white p-2 text-left transition hover:border-[#C48B3B] focus-visible:outline-2 focus-visible:outline-[#8B4F1F]"
                        >
                          {direction === -1 && (
                            <img
                              key={adjacent.sample.src}
                              src={adjacent.sample.src}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="h-12 w-14 shrink-0 rounded-lg object-cover"
                            />
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block text-xs font-semibold text-[#8B4F1F] sm:text-xs">
                              {direction === -1 ? "← Previous Sample" : "Next Sample →"}
                            </span>
                            <span className="mt-1 block truncate text-xs font-bold text-[#1F1916]">
                              Sample #{adjacentNumber}
                            </span>
                          </span>
                          {direction === 1 && (
                            <img
                              key={adjacent.sample.src}
                              src={adjacent.sample.src}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="h-12 w-14 shrink-0 rounded-lg object-cover"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex min-h-[35vh] min-w-0 flex-col lg:min-h-0">
                  <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-12 sm:px-7 lg:pt-7">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B4F1F]">
                          Parth Home Decor • Sample #{currentNumber}
                        </span>
                        <h2 className="mt-2 pr-1 font-sans text-2xl font-bold leading-tight text-[#1F1916] sm:text-3xl">
                          {currentDetails.title}
                        </h2>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <button
                          type="button"
                          onClick={() => toggleShortlist(selectedIndex)}
                          aria-pressed={shortlisted.includes(selectedIndex)}
                          aria-label={shortlisted.includes(selectedIndex) ? "Remove from shortlist" : "Add to shortlist"}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DDD0] bg-white text-xl shadow-sm hover:border-[#C48B3B]"
                        >
                          {shortlisted.includes(selectedIndex) ? "❤️" : "♡"}
                        </button>
                        <button
                          type="button"
                          onClick={shareCurrentSample}
                          aria-label="Share design"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DDD0] bg-white text-[#8B4F1F] shadow-sm hover:border-[#C48B3B]"
                        >
                          <Share2 size={17} />
                        </button>
                      </div>
                    </div>
                    {shareFeedback && (
                      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8B4F1F]">
                        <Copy size={13} /> {shareFeedback}
                      </p>
                    )}

                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {[
                        { icon: Ruler, label: "Custom-Sized Fit" },
                        { icon: ShieldCheck, label: "Material Specs Listed" },
                        { icon: Clock3, label: "1–3 Day Installation" },
                      ].map(({ icon: Icon, label }) => (
                        <div key={label} className="flex flex-col items-center gap-2 rounded-xl border border-[#E8DDD0] bg-white p-3 text-center">
                          <Icon size={19} className="text-[#8B4F1F]" />
                          <span className="text-xs font-semibold leading-tight text-[#5C4033] sm:text-xs">{label}</span>
                        </div>
                      ))}
                    </div>

                    <section className="mt-6 rounded-xl border border-[#E8DDD0] bg-white p-4">
                      <h3 className="font-sans text-lg font-bold text-[#1F1916]">Design Specifications</h3>
                      <dl className="mt-3 space-y-3 text-sm">
                        <div>
                          <dt className="font-semibold text-[#8B4F1F]">Look &amp; Style</dt>
                          <dd className="mt-0.5 text-[#5C5148]">{currentDetails.look}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#8B4F1F]">Typical Wall / Room Size</dt>
                          <dd className="mt-0.5 text-[#5C5148]">{currentDetails.size}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#8B4F1F]">Material Specs &amp; Options</dt>
                          <ul className="mt-1 space-y-1.5">
                            {currentDetails.materials.map((material) => (
                              <li key={material} className="flex items-start gap-2 text-[#5C5148]">
                                <Check size={15} className="mt-0.5 shrink-0 text-[#C48B3B]" />
                                <span>{material}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </dl>
                    </section>
                    <p className="mt-3 text-xs leading-relaxed text-[#6E6259]">
                      Specifications are starting suggestions. Our team will confirm materials and measurements during your free site visit.
                    </p>
                  </div>
                  <div className="sticky bottom-0 border-t border-[#E8DDD0] bg-white p-3 sm:p-4">
                    <a
                      href={quotationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center rounded-xl bg-[#1F1916] px-5 py-4 text-center text-sm font-bold tracking-wide text-white transition hover:bg-[#5C4033] sm:text-base"
                    >
                      GET FREE QUOTE ON WHATSAPP →
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`Hi family, take a look at this ${currentDetails.title} design from Parth Home Decor: ${typeof window !== "undefined" ? window.location.href : ""}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 flex w-full items-center justify-center rounded-xl border border-[#C48B3B] px-5 py-3 text-center text-sm font-bold text-[#8B4F1F]"
                    >
                      <Share2 size={16} className="mr-2" /> Share with Family
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {shortlisted.length > 0 && (
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            aria-live="polite"
            className="fixed bottom-20 left-1/2 z-[60] flex w-max max-w-[calc(100vw-24px)] -translate-x-1/2 flex-wrap items-center justify-center gap-2 rounded-full border border-[#E8DDD0] bg-white/95 px-3 py-2 shadow-2xl backdrop-blur-md sm:bottom-6 sm:gap-3 sm:px-5"
          >
            <span className="whitespace-nowrap text-xs font-bold text-[#1F1916] sm:text-sm">
              ❤️ {shortlisted.length} {shortlisted.length === 1 ? "Design" : "Designs"} Shortlisted
            </span>
            <a
              href={shortlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full bg-[#1F1916] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#5C4033] sm:px-4 sm:text-sm"
            >
              Send All on WhatsApp →
            </a>
            <button
              type="button"
              onClick={() => setShortlisted([])}
              className="rounded-full px-2 py-2 text-xs font-semibold text-[#8B4F1F] hover:bg-[#FAF4EC]"
            >
              Clear
            </button>
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  );
}
