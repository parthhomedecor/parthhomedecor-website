import { useEffect, useState, type SyntheticEvent } from "react";
import { MessageCircle, X } from "lucide-react";
import { PageShell } from "../components/PageShell";
import { designIdeaCategories, type DesignIdea } from "../data/designIdeasGallery";

const imageFallback = "/images/references/false-ceiling-1.png";
const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
  if (event.currentTarget.src.endsWith(imageFallback)) return;
  event.currentTarget.src = imageFallback;
};

export default function DesignIdeas() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<DesignIdea | null>(null);
  const group = designIdeaCategories[active];

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const quoteLink = selected
    ? `https://wa.me/917017237170?text=${encodeURIComponent(
        `Hi Parth Home Decor, I would like a quote for the ${selected.title} design.`,
      )}`
    : "";

  return (
    <PageShell>
      <section className="bg-[#FAF4EC] py-16 md:py-20">
        <div className="container-luxury text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B4F1F]">Project &amp; Design References</span>
          <h1 className="mt-4 font-sans text-4xl font-bold text-[#1F1916] md:text-6xl">Design Ideas</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5C5148]">
            Explore completed Parth Home Decor work, showroom references and selected design inspiration by category. Verify colours and textures against physical samples.
          </p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="container-luxury">
          <div className="flex flex-wrap justify-center gap-2">
            {designIdeaCategories.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setActive(index);
                  setSelected(null);
                }}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                  active === index
                    ? "bg-[#8B4F1F] text-white"
                    : "border border-stone-300 text-[#1F1916] hover:border-[#8B4F1F]"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
          <h2 className="mt-10 text-center font-sans text-3xl font-bold text-[#1F1916]">{group.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#5C5148]">
            {group.description}
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {group.designs.map((design) => (
              <button
                key={design.title}
                type="button"
                onClick={() => setSelected(design)}
                className="group gold-corner-reveal relative overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-[#C48B3B] hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={design.image}
                    alt={design.alt}
                    loading="lazy"
                    onError={handleImageError}
                    className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                  <span className="tap-to-zoom pointer-events-none absolute bottom-3 right-3 rounded-full border border-[#C48B3B]/50 bg-[#14110F]/85 px-3 py-1.5 text-[10px] font-semibold text-[#F7F4EF]">Tap to Zoom</span>
                </div>
                <div className="p-4">
                  <h3 className="font-sans text-base font-bold text-[#1F1916]">{design.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5148]">{design.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {design.materials.map((material) => (
                      <span key={material} className="rounded-full bg-[#FAF4EC] px-3 py-1 text-xs font-medium text-[#8B4F1F]">
                        {material}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-[#8B4F1F]">View details</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close design details"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-black/70 p-2 text-white"
            >
              <X size={20} />
            </button>
            <div className="grid md:grid-cols-2">
              <img src={selected.image} alt={selected.alt} onError={handleImageError} className="h-full min-h-[300px] w-full object-cover" />
              <div className="p-6 md:p-10">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B4F1F]">{group.title}</span>
                <h3 className="mt-3 font-sans text-3xl font-bold text-[#1F1916]">{selected.title}</h3>
                <p className="mt-5 text-sm leading-relaxed text-[#5C5148]">{selected.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.materials.map((material) => (
                    <span key={material} className="rounded-full border border-stone-300 px-3 py-1.5 text-xs font-medium text-[#5C4033]">
                      {material}
                    </span>
                  ))}
                </div>
                <a
                  href={quoteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#8B4F1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6E3D16]"
                >
                  <MessageCircle size={16} /> Get a WhatsApp Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}
