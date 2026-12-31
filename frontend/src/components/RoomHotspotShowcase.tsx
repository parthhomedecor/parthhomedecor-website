import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import heroBg from "../assets/HomePageHero.png";

interface Hotspot {
  id: string;
  label: string;
  title: string;
  materials: string[];
  filterMaterial: string;
  benefits: string[];
  position: { left: string; top: string };
}

const hotspots: Hotspot[] = [
  {
    id: "ceiling",
    label: "Ceiling",
    title: "False Ceiling + Architectural Light",
    materials: ["False Ceiling", "COB & Profile Lights", "Jhoomar"],
    filterMaterial: "False Ceiling",
    benefits: ["Clean cable concealment", "Layered ambience", "Custom cove profiles"],
    position: { left: "48%", top: "18%" },
  },
  {
    id: "feature-wall",
    label: "Feature Wall",
    title: "Fluted + Marble Feature Wall",
    materials: ["WPC Louvers", "UV Marble", "Charcoal", "PU Stone", "Wallpaper"],
    filterMaterial: "WPC Fluted Louvers (17mm/23mm)",
    benefits: ["Premium depth", "Easy maintenance", "Acoustic softness"],
    position: { left: "72%", top: "46%" },
  },
  {
    id: "window",
    label: "Window",
    title: "Designer Curtains & Blinds",
    materials: ["Designer Curtains", "Roman & Roller Blinds"],
    filterMaterial: "Curtains & Blinds",
    benefits: ["Light control", "Privacy", "Soft luxury finish"],
    position: { left: "25%", top: "42%" },
  },
  {
    id: "cabinetry",
    label: "Modular Cabinetry",
    title: "TV Unit / Kitchen & Wardrobes",
    materials: ["TV Unit", "Modular Kitchen", "Modular Wardrobes"],
    filterMaterial: "Modular Kitchens",
    benefits: ["Smart storage", "Precision fit", "Durable hardware"],
    position: { left: "62%", top: "73%" },
  },
  {
    id: "flooring",
    label: "Flooring",
    title: "SPC / Wooden Flooring",
    materials: ["SPC Flooring", "Wooden Flooring", "Artificial Grass"],
    filterMaterial: "SPC & Wooden Flooring",
    benefits: ["Warm underfoot", "Long-lasting finish", "Easy upkeep"],
    position: { left: "38%", top: "82%" },
  },
];

export function RoomHotspotShowcase() {
  const [activeId, setActiveId] = useState(hotspots[0].id);
  const navigate = useNavigate();
  const active = hotspots.find((spot) => spot.id === activeId) ?? hotspots[0];

  const viewMatching = () => {
    navigate(`/?axis=material&value=${encodeURIComponent(active.filterMaterial)}#design-gallery`);
  };

  const whatsappLink = `https://wa.me/917017237170?text=${encodeURIComponent(
    `Hi Parth Home Decor, I want a quote for ${active.title}.`,
  )}`;

  return (
    <section id="room-explorer" className="bg-espresso-deep py-20 text-ivory md:py-28">
      <div className="container-luxury">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-gold">
              Complete Home Under One Roof
            </span>
            <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight md:text-5xl">
              Explore every layer of a beautifully finished room.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ivory/65">
            Tap a glowing pin to discover the materials, benefits and coordinated designs behind it.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(290px,.65fr)]">
          <div className="relative min-h-[430px] overflow-hidden rounded-sm border border-gold/20 bg-charcoal md:min-h-[620px]">
            <img
              src={heroBg}
              alt="Luxury living room with coordinated interior finishes"
              className="absolute inset-0 h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.src = heroBg;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/70 via-transparent to-espresso-deep/20" />

            {hotspots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                aria-label={`Explore ${spot.label}`}
                aria-pressed={activeId === spot.id}
                onClick={() => setActiveId(spot.id)}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={spot.position}
              >
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gold/70 bg-espresso-deep/80 shadow-[0_0_0_8px_rgba(184,134,45,.14)] backdrop-blur">
                  <span className="absolute inset-0 animate-ping rounded-full bg-gold/35" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-gold" />
                </span>
                <span className="absolute left-1/2 top-12 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-espresso-deep/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-ivory backdrop-blur sm:block">
                  {spot.label}
                </span>
              </button>
            ))}
          </div>

          <motion.aside
            key={active.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-between rounded-sm border border-gold/20 bg-ivory p-6 text-charcoal md:p-8"
          >
            <div>
              <div className="flex items-center gap-2 text-gold-deep">
                <Sparkles size={16} />
                <span className="text-[10px] font-bold uppercase tracking-[0.28em]">
                  {active.label}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl md:text-3xl">{active.title}</h3>
              <div className="mt-6 flex flex-wrap gap-2">
                {active.materials.map((material) => (
                  <span
                    key={material}
                    className="rounded-full border border-gold/35 bg-gold/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em]"
                  >
                    {material}
                  </span>
                ))}
              </div>
              <h4 className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-espresso">
                Typical benefits
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-charcoal/70">
                {active.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={viewMatching}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-espresso-deep px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-ivory transition hover:bg-espresso"
              >
                View Designs <ArrowRight size={14} />
              </button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-gold px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-espresso-deep transition hover:bg-gold/10"
              >
                <MessageCircle size={14} /> Get Quote on WhatsApp
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
