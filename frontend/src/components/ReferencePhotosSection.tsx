import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  Share2,
  ShieldCheck,
  Timer,
  X,
} from "lucide-react";
import { catalog, type ReferenceCategory } from "../data/catalog";

const categories: ReferenceCategory[] = ["TV Units", "Walls", "False Ceilings", "Selective Lights"];

export function ReferencePhotosSection() {
  const [category, setCategory] = useState<ReferenceCategory>("TV Units");
  const [slideIndex, setSlideIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [readMore, setReadMore] = useState(false);

  const categoryProjects = useMemo(
    () => catalog.filter((project) => project.category === category),
    [category],
  );

  useEffect(() => {
    setSlideIndex(0);
  }, [category]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalIndex(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const moveSlide = (direction: number) => {
    setSlideIndex((current) => (current + direction + categoryProjects.length) % categoryProjects.length);
  };

  const openProject = (projectId: string) => {
    const index = catalog.findIndex((project) => project.id === projectId);
    setModalIndex(index);
    setSaved(false);
    setShareStatus("");
    setReadMore(false);
  };

  const moveModal = (direction: number) => {
    setModalIndex((current) => {
      if (current === null) return null;
      return (current + direction + catalog.length) % catalog.length;
    });
    setReadMore(false);
  };

  const shareProject = async () => {
    if (modalIndex === null) return;
    const project = catalog[modalIndex];
    try {
      if (navigator.share) {
        await navigator.share({ title: project.title, text: project.highlight, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
      }
      setShareStatus("Project link ready");
    } catch {
      setShareStatus("Sharing was not available");
    }
  };

  const activeProject = modalIndex === null ? null : catalog[modalIndex];

  return (
    <section id="reference-photos" className="bg-white py-24 md:py-32">
      <div className="container-luxury">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#8B4F1F]">
              Reference Photos
            </span>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-[#1F1916] md:text-6xl">
              See the finish before you choose it.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C5148]">
            Explore real project compositions. Open any photo for dimensions, materials and a free quote.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] transition ${
                category === item
                  ? "bg-[#1F1916] text-white"
                  : "border border-[#D9D3CD] text-[#1F1916] hover:border-[#8B4F1F]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-[#E8E3DD] bg-[#FAF4EC] p-4 md:p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {categoryProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => openProject(project.id)}
                className={`group relative overflow-hidden rounded-md bg-[#E8E3DD] text-left ${
                  index === slideIndex ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                    index === slideIndex ? "aspect-[16/10] md:h-full" : "aspect-[4/3]"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F1916]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#C48B3B]">
                    {project.style}
                  </span>
                  <h3 className="mt-2 font-display text-xl text-white">{project.title}</h3>
                </div>
                <span className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-[#1F1916]">
                  <Expand size={15} />
                </span>
              </button>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex gap-2">
              {categoryProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  aria-label={`Show project ${index + 1}`}
                  onClick={() => setSlideIndex(index)}
                  className={`h-2 rounded-full transition ${index === slideIndex ? "w-8 bg-[#8B4F1F]" : "w-2 bg-[#D9D3CD]"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous project" onClick={() => moveSlide(-1)} className="rounded-full border border-[#D9D3CD] p-3 text-[#1F1916] hover:border-[#8B4F1F]">
                <ChevronLeft size={17} />
              </button>
              <button type="button" aria-label="Next project" onClick={() => moveSlide(1)} className="rounded-full border border-[#D9D3CD] p-3 text-[#1F1916] hover:border-[#8B4F1F]">
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeProject && modalIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1F1916]/55 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            onClick={() => setModalIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-lg bg-white"
            >
              <button
                type="button"
                aria-label="Close project"
                onClick={() => setModalIndex(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-white p-2.5 text-[#1F1916] shadow"
              >
                <X size={18} />
              </button>
              <div className="grid md:grid-cols-[1.15fr_.85fr]">
                <div className="bg-[#FAF4EC] p-4 md:p-6">
                  <img
                    src={activeProject.image}
                    alt={activeProject.alt}
                    className="h-[420px] w-full rounded-md object-cover md:h-[620px]"
                  />
                  <div className="mt-4 flex justify-between">
                    <button type="button" onClick={() => moveModal(-1)} className="inline-flex items-center gap-2 rounded-md border border-[#D9D3CD] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#1F1916]">
                      <ChevronLeft size={15} /> Previous Project
                    </button>
                    <button type="button" onClick={() => moveModal(1)} className="inline-flex items-center gap-2 rounded-md border border-[#D9D3CD] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#1F1916]">
                      Next Project <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
                <div className="p-6 md:p-10">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      aria-label="Save project"
                      onClick={() => setSaved((value) => !value)}
                      className={`rounded-full border p-2.5 ${saved ? "border-[#8B4F1F] bg-[#8B4F1F] text-white" : "border-[#D9D3CD] text-[#1F1916]"}`}
                    >
                      <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
                    </button>
                    <button type="button" aria-label="Share project" onClick={shareProject} className="rounded-full border border-[#D9D3CD] p-2.5 text-[#1F1916]">
                      <Share2 size={16} />
                    </button>
                  </div>
                  {shareStatus && <p className="mt-2 text-right text-[10px] text-[#5C5148]">{shareStatus}</p>}
                  <span className="mt-6 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#8B4F1F]">
                    {activeProject.category}
                  </span>
                  <h3 className="mt-3 font-display text-3xl text-[#1F1916]">{activeProject.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#5C5148]">{activeProject.highlight}</p>

                  <div className="mt-7 grid grid-cols-3 gap-2">
                    {[
                      { icon: Expand, label: "Customisable Designs" },
                      { icon: ShieldCheck, label: "Quality Warranty" },
                      { icon: Timer, label: "Fast 2–3 Day Installation" },
                    ].map((badge) => (
                      <div key={badge.label} className="rounded-md border border-[#E8E3DD] p-3 text-center">
                        <badge.icon size={16} className="mx-auto text-[#8B4F1F]" />
                        <span className="mt-2 block text-[8px] font-bold uppercase leading-tight tracking-[0.11em] text-[#1F1916]">
                          {badge.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <dl className="mt-7 divide-y divide-[#E8E3DD] text-sm">
                    {[
                      ["Area/Layout", activeProject.areaLayout],
                      ["Approx. Wall Size", activeProject.approxWallSize],
                      ["Style", activeProject.style],
                      ["Materials Used", activeProject.materials.join(", ")],
                      ["Colour Theme", activeProject.colourTheme],
                    ].map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[120px_1fr] gap-3 py-3">
                        <dt className="font-semibold text-[#1F1916]">{label}</dt>
                        <dd className="text-[#5C5148]">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button type="button" onClick={() => setReadMore((value) => !value)} className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8B4F1F]">
                    {readMore ? "Read Less" : "Read More"}
                  </button>
                  {readMore && <p className="mt-3 text-sm leading-relaxed text-[#5C5148]">{activeProject.readMore}</p>}
                  <a
                    href={`https://wa.me/917017237170?text=${encodeURIComponent(
                      `Hi Parth Home Decor, I want a free quote for ${activeProject.title}.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 flex items-center justify-center gap-2 rounded-md bg-[#1F1916] px-5 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white"
                  >
                    <MessageCircle size={15} /> Get Free Quote
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
