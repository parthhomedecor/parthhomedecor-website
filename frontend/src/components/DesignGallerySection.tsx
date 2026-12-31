import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, MessageCircle, Search, X } from "lucide-react";
import {
  catalog,
  catalogImageFallback,
  materials,
  rooms,
  styles,
  type CatalogEntry,
  type DesignStyle,
  type Material,
  type Room,
} from "../data/catalog";

type Axis = "all" | "room" | "material" | "style";

const axisOptions: { value: Axis; label: string }[] = [
  { value: "all", label: "All" },
  { value: "room", label: "Rooms" },
  { value: "material", label: "Materials" },
  { value: "style", label: "Styles" },
];

function imageError(event: React.SyntheticEvent<HTMLImageElement>) {
  event.currentTarget.src = catalogImageFallback;
}

export function DesignGallerySection() {
  const location = useLocation();
  const navigate = useNavigate();
  const [axis, setAxis] = useState<Axis>("all");
  const [selection, setSelection] = useState("");
  const [search, setSearch] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<CatalogEntry | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const nextAxis = params.get("axis");
    const nextValue = params.get("value") ?? "";
    setAxis(nextAxis === "room" || nextAxis === "material" || nextAxis === "style" ? nextAxis : "all");
    setSelection(nextValue);
  }, [location.search]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedEntry(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const choices = axis === "room" ? rooms : axis === "material" ? materials : axis === "style" ? styles : [];

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return catalog.filter((entry) => {
      const matchesAxis =
        axis === "all" ||
        (axis === "room" && (!selection || entry.room === selection)) ||
        (axis === "material" && (!selection || entry.materials.includes(selection as Material))) ||
        (axis === "style" && (!selection || entry.style === selection));
      const searchable = `${entry.title} ${entry.room} ${entry.style} ${entry.materials.join(" ")} ${entry.highlight}`.toLowerCase();
      return matchesAxis && (!query || searchable.includes(query));
    });
  }, [axis, search, selection]);

  const chooseAxis = (nextAxis: Axis) => {
    setAxis(nextAxis);
    setSelection("");
    navigate(nextAxis === "all" ? "/#design-gallery" : `/?axis=${nextAxis}#design-gallery`);
  };

  const chooseValue = (value: string) => {
    setSelection(value);
    navigate(`/?axis=${axis}&value=${encodeURIComponent(value)}#design-gallery`);
  };

  const whatsappLink = (entry: CatalogEntry) =>
    `https://wa.me/917017237170?text=${encodeURIComponent(
      `Hi Parth Home Decor, I want this look for my home: ${entry.title}.`,
    )}`;

  return (
    <section id="design-gallery" className="container-luxury py-20 md:py-28">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.35em] text-gold-deep">
            Design & Product Gallery
          </span>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight text-espresso-deep md:text-5xl">
            Find a look that feels like home.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Discover coordinated room, material and style ideas, then take your favourite look to the showroom.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 rounded-sm border border-gold/20 bg-card p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {axisOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => chooseAxis(option.value)}
              className={`rounded-full px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] transition ${
                axis === option.value
                  ? "bg-espresso-deep text-ivory"
                  : "border border-gold/30 text-espresso-deep hover:bg-gold/10"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <label className="flex min-w-[250px] items-center gap-3 rounded-full border border-gold/30 bg-background px-4 py-2.5">
          <Search size={16} className="text-gold-deep" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search designs..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
      </div>

      {axis !== "all" && (
        <div className="mt-4 flex flex-wrap gap-2">
          {choices.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => chooseValue(choice)}
              className={`rounded-full px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.11em] transition ${
                selection === choice
                  ? "bg-gold text-espresso-deep"
                  : "border border-gold/25 bg-card text-espresso-deep hover:border-gold"
              }`}
            >
              {choice}
            </button>
          ))}
        </div>
      )}

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((entry, index) => (
          <motion.button
            key={entry.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (index % 3) * 0.07 }}
            onClick={() => setSelectedEntry(entry)}
            className="group overflow-hidden rounded-sm border border-gold/20 bg-card text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={entry.image}
                alt={entry.alt}
                loading="lazy"
                onError={imageError}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/75 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-espresso-deep backdrop-blur">
                {entry.room}
              </span>
            </div>
            <div className="p-5">
              <div className="text-[9px] font-bold uppercase tracking-[0.19em] text-gold-deep">
                {entry.style}
              </div>
              <h3 className="mt-2 font-display text-xl text-espresso-deep">{entry.title}</h3>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {entry.highlight}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {entry.materials.slice(0, 3).map((material) => (
                  <span key={material} className="rounded-full bg-gold/10 px-2.5 py-1 text-[9px] font-semibold text-espresso-deep">
                    {material}
                  </span>
                ))}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-sm border border-dashed border-gold/40 p-10 text-center text-sm text-muted-foreground">
          No designs match this combination. Try another material or clear the search.
        </div>
      )}

      <AnimatePresence>
        {selectedEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso-deep/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedEntry.title}
            onClick={() => setSelectedEntry(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-sm bg-ivory"
            >
              <button
                type="button"
                aria-label="Close design details"
                onClick={() => setSelectedEntry(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-espresso-deep/85 p-2.5 text-ivory"
              >
                <X size={18} />
              </button>
              <div className="grid md:grid-cols-[1.15fr_.85fr]">
                <img
                  src={selectedEntry.image}
                  alt={selectedEntry.alt}
                  onError={imageError}
                  className="h-full min-h-[360px] w-full object-cover"
                />
                <div className="p-6 md:p-10">
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-deep">
                    {selectedEntry.room} · {selectedEntry.style}
                  </div>
                  <h3 className="mt-4 font-display text-3xl text-espresso-deep">{selectedEntry.title}</h3>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    {selectedEntry.highlight}
                  </p>
                  <h4 className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-espresso-deep">
                    Featured materials
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedEntry.materials.map((material) => (
                      <span key={material} className="rounded-full border border-gold/35 px-3 py-1.5 text-[10px] font-semibold text-espresso-deep">
                        {material}
                      </span>
                    ))}
                  </div>
                  <a
                    href={whatsappLink(selectedEntry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-10 flex items-center justify-center gap-2 rounded-full bg-espresso-deep px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ivory"
                  >
                    <MessageCircle size={15} /> Get This Look for Your Home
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
