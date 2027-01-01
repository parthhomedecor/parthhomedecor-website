import { useState } from "react";
import { ArrowRight } from "lucide-react";

type HotspotId = "wall" | "marble" | "lighting" | "console";

const hotspots: Array<{
  id: HotspotId;
  label: string;
  title: string;
  detail: string;
  position: { left: string; top: string };
}> = [
  {
    id: "wall",
    label: "WPC Louvers",
    title: "WPC Louver Panels",
    detail: "Waterproof finish with deep 3D wood grain.",
    position: { left: "25%", top: "48%" },
  },
  {
    id: "marble",
    label: "UV Marble",
    title: "UV Marble High-Gloss Sheet",
    detail: "A mirror-smooth marble finish for the TV backdrop.",
    position: { left: "52%", top: "44%" },
  },
  {
    id: "lighting",
    label: "Warm Lighting",
    title: "Warm LED Profile & COB Lights",
    detail: "Architectural warm glow with layered illumination.",
    position: { left: "52%", top: "15%" },
  },
  {
    id: "console",
    label: "TV Console",
    title: "Custom Modular TV Console",
    detail: "HDHMR construction with soft-close hardware.",
    position: { left: "53%", top: "77%" },
  },
];

export function RoomHotspotShowcase() {
  const [activeId, setActiveId] = useState<HotspotId | null>(null);
  const active = hotspots.find((spot) => spot.id === activeId);

  return (
    <section id="room-explorer" className="bg-[#14110F] py-16 text-[#F7F4EF] md:py-24">
      <div className="container-luxury">
        <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#C48B3B]">Tap the Hotspot</span>
            <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight md:text-5xl">
              Discover the details in a finished TV wall.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65">
            Select a gold point to explore each coordinated material and finish.
          </p>
        </div>

        <div
          className="relative isolate aspect-[4/3] overflow-hidden rounded-xl border border-[#C48B3B]/25 bg-[#1F1916] sm:aspect-[16/9]"
          onMouseLeave={() => setActiveId(null)}
        >
          <img
            src="/images/before-after/after.jpg"
            alt="WPC louver and UV marble TV wall with a custom console"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#14110F]/55 via-transparent to-[#14110F]/10" />

          {hotspots.map((spot) => (
            <button
              key={spot.id}
              type="button"
              aria-label={`Show details for ${spot.title}`}
              aria-expanded={activeId === spot.id}
              onMouseEnter={() => setActiveId(spot.id)}
              onFocus={() => setActiveId(spot.id)}
              onClick={() => setActiveId((current) => current === spot.id ? null : spot.id)}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full p-2"
              style={spot.position}
            >
              <span className="hotspot-pulse relative flex h-9 w-9 items-center justify-center rounded-full border border-[#C48B3B]/80 bg-[#14110F]/85 shadow-[0_0_22px_rgba(196,139,59,0.38)] backdrop-blur">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C48B3B]" />
              </span>
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#14110F]/90 px-2.5 py-1 text-[10px] font-semibold text-[#F7F4EF] sm:text-xs">
                {spot.label}
              </span>
            </button>
          ))}

          {active && (
            <div
              role="status"
              className="absolute bottom-3 left-1/2 z-20 w-[min(290px,calc(100%-24px))] -translate-x-1/2 rounded-xl border border-[#C48B3B]/45 bg-[#14110F]/95 p-4 text-[#F7F4EF] shadow-2xl backdrop-blur-md sm:bottom-5 sm:left-auto sm:right-5 sm:translate-x-0"
              onMouseEnter={() => setActiveId(active.id)}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C48B3B]">{active.label}</p>
              <h3 className="mt-1 text-sm font-bold">{active.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/70">{active.detail}</p>
              <a
                href={`https://wa.me/917017237170?text=${encodeURIComponent(`Hi Parth Home Decor, please share the price for ${active.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer mt-3 inline-flex items-center gap-2 rounded-full bg-[#C48B3B] px-3 py-2 text-[10px] font-bold text-[#14110F]"
              >
                Ask Price on WhatsApp <ArrowRight size={13} />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
