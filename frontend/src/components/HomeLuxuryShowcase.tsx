import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const solutionCards = [
  {
    title: "WPC & TV Walls",
    image: "/images/design-samples/tv%20unit%20and%20wpc.jpeg",
    alt: "Walnut WPC louvers framing a designer TV wall",
    layout: "md:col-span-7 md:row-span-2",
  },
  {
    title: "Modular Kitchens",
    image: "/images/references/kitchen-1.png",
    alt: "Warm neutral modular kitchen with an island",
    layout: "md:col-span-5",
  },
  {
    title: "False Ceilings",
    image: "/images/design-samples/ceiling%20(5).jpeg",
    alt: "Layered false ceiling with warm architectural lighting",
    layout: "md:col-span-5",
  },
  {
    title: "UV Marble & Charcoal",
    image: "/images/design-samples/wall%20and%20uv%20sheet.jpeg",
    alt: "UV marble and textured wall-panel installation",
    layout: "md:col-span-6",
  },
  {
    title: "Designer Lighting",
    image: "/images/references/light-1.png",
    alt: "Sculptural chandelier in a finished interior",
    layout: "md:col-span-6",
  },
] as const;

export function HomeBentoGrid() {
  return (
    <section className="bg-[#F7F4EF] px-0 py-14 lg:py-20" aria-labelledby="core-solutions-title">
      <div className="container-luxury">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#6E655D]">
              The collection
            </span>
            <h2
              id="core-solutions-title"
              className="mt-3 max-w-2xl font-display text-4xl font-normal leading-tight text-[#14110F] md:text-5xl"
            >
              Materials for a life well lived.
            </h2>
          </div>
          <div className="flex flex-wrap gap-5 text-sm">
            <Link
              to="/estimate"
              className="btn-gold-shimmer inline-flex items-center gap-2 border-b border-[#B88A44] pb-1 text-[#14110F] transition hover:text-[#6E655D]"
            >
              Get 4-Step Instant Quote <ArrowRight size={15} />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 border-b border-[#14110F]/20 pb-1 text-[#14110F] transition hover:border-[#B88A44]"
            >
              View All 26+ Products <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:auto-rows-[205px] md:grid-cols-12 md:gap-4">
          {solutionCards.map((card, index) => (
            <Link
              key={card.title}
              to="/products"
              className={`group relative isolate min-h-[230px] overflow-hidden bg-[#14110F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A44] md:min-h-0 ${card.layout}`}
            >
              <img
                src={card.image}
                alt={card.alt}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#14110F]/75 via-[#14110F]/15 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white sm:p-7">
                <span className="font-display text-2xl leading-none sm:text-3xl">
                  {card.title}
                </span>
                <ArrowRight
                  size={19}
                  className="mb-0.5 shrink-0 text-[#E5C998] transition-transform duration-500 group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const calculatorMaterials = [
  {
    id: "pvc-10",
    label: '10" PVC Panel',
    coverageMin: 8.33,
    coverageMax: 8.33,
    coverageLabel: "8.33 sq.ft",
    unit: "panels",
  },
  {
    id: "pvc-12",
    label: '12" PVC Panel',
    coverageMin: 10,
    coverageMax: 10,
    coverageLabel: "10.0 sq.ft",
    unit: "panels",
  },
  {
    id: "fluted",
    label: "Fluted Panel",
    coverageMin: 8.33,
    coverageMax: 10,
    coverageLabel: "8.33–10 sq.ft",
    unit: "panels",
  },
  {
    id: "wpc-6",
    label: '6" WPC Louver',
    coverageMin: 4.75,
    coverageMax: 4.75,
    coverageLabel: "4.75 sq.ft",
    unit: "louvers",
  },
  {
    id: "wpc-6-5",
    label: '6.5" WPC Louver',
    coverageMin: 5.15,
    coverageMax: 5.15,
    coverageLabel: "5.15 sq.ft",
    unit: "louvers",
  },
  {
    id: "uv-sheet",
    label: "4×8 UV Marble Sheet",
    coverageMin: 32,
    coverageMax: 32,
    coverageLabel: "32 sq.ft",
    unit: "sheets",
  },
  {
    id: "uv-roll",
    label: "4×10 UV Marble Roll",
    coverageMin: 40,
    coverageMax: 40,
    coverageLabel: "40 sq.ft",
    unit: "rolls",
  },
  {
    id: "charcoal",
    label: '5.5" Charcoal Panel',
    coverageMin: 3.67,
    coverageMax: 4.35,
    coverageLabel: "3.67–4.35 sq.ft",
    unit: "panels",
  },
] as const;

type CalculatorMaterialId = (typeof calculatorMaterials)[number]["id"];

export function WallPanelCalculator() {
  const [width, setWidth] = useState(12);
  const [height, setHeight] = useState(10);
  const [materialId, setMaterialId] = useState<CalculatorMaterialId>("pvc-10");
  const selectedMaterial =
    calculatorMaterials.find((material) => material.id === materialId) ??
    calculatorMaterials[0];
  const area = width * height;
  const quantityMin = Math.ceil((area * 1.1) / selectedMaterial.coverageMax);
  const quantityMax = Math.ceil((area * 1.1) / selectedMaterial.coverageMin);
  const quantity =
    quantityMin === quantityMax ? String(quantityMin) : `${quantityMin}–${quantityMax}`;
  const installationTime = area <= 120 ? "1 Day" : "1–2 Days";
  const quoteMessage = [
    "Hi Parth Home Decor, please share an estimate for my wall.",
    `Width: ${width} ft`,
    `Height: ${height} ft`,
    `Wall area: ${area} sq.ft`,
    `Material: ${selectedMaterial.label}`,
    `Approx. quantity (including 10% wastage): ${quantity} ${selectedMaterial.unit}`,
    `Coverage: ${selectedMaterial.coverageLabel} per ${selectedMaterial.unit.replace(/s$/, "")}`,
  ].join("\n");

  return (
    <section
      className="bg-[#14110F] px-0 py-14 text-white lg:py-20"
      aria-labelledby="wall-calculator-title"
    >
      <div className="container-luxury">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#E5C998]">
              Made to measure
            </span>
            <h2
              id="wall-calculator-title"
              className="mt-3 max-w-xl font-display text-4xl font-normal leading-tight sm:text-5xl"
            >
              Begin with the dimensions.
            </h2>

            <div className="mt-8 space-y-6">
              <label htmlFor="wall-width" className="block">
                <span className="flex items-center justify-between gap-3 text-sm">
                  <span>Wall width</span>
                  <span className="text-[#E5C998]">{width} ft</span>
                </span>
                <input
                  id="wall-width"
                  type="range"
                  min={6}
                  max={25}
                  step={1}
                  value={width}
                  onChange={(event) => setWidth(Number(event.target.value))}
                  className="mt-3 w-full accent-[#B88A44]"
                />
                <span className="mt-1 flex justify-between text-xs text-white/50">
                  <span>6 ft</span>
                  <span>25 ft</span>
                </span>
              </label>

              <label htmlFor="wall-height" className="block">
                <span className="flex items-center justify-between gap-3 text-sm">
                  <span>Wall height</span>
                  <span className="text-[#E5C998]">{height} ft</span>
                </span>
                <input
                  id="wall-height"
                  type="range"
                  min={8}
                  max={14}
                  step={1}
                  value={height}
                  onChange={(event) => setHeight(Number(event.target.value))}
                  className="mt-3 w-full accent-[#B88A44]"
                />
                <span className="mt-1 flex justify-between text-xs text-white/50">
                  <span>8 ft</span>
                  <span>14 ft</span>
                </span>
              </label>
            </div>

            <div className="mt-7">
              <p className="text-xs uppercase tracking-[0.18em] text-white/55">Material</p>
              <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-5">
                {calculatorMaterials.map((material) => (
                  <button
                    key={material.id}
                    type="button"
                    aria-pressed={material.id === materialId}
                    onClick={() => setMaterialId(material.id)}
                    className={`border-b py-2 text-left text-xs leading-tight transition sm:text-sm ${
                      material.id === materialId
                        ? "border-[#B88A44] text-[#E5C998]"
                        : "border-transparent text-white/65 hover:text-white"
                    }`}
                  >
                    {material.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
              <p className="text-sm text-white/70">{selectedMaterial.label}</p>
              <p className="whitespace-nowrap rounded-full border border-[#C48B3B]/35 bg-[#C48B3B]/10 px-3 py-1.5 text-xs font-medium text-[#E5C998]">Approx. Material Count</p>
            </div>
            <div className="grid grid-cols-2 gap-5 border-b border-white/15 py-6">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-white/55">Wall area</p>
                <p className="mt-2 font-display text-4xl text-[#E5C998] sm:text-5xl">
                  {area} <span className="text-lg">sq.ft</span>
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-white/55">Approx. quantity</p>
                <p className="mt-2 font-display text-4xl text-[#E5C998] sm:text-5xl">
                  {quantity}
                </p>
                <p className="text-xs text-white/55">{selectedMaterial.unit}, incl. 10% wastage</p>
                <p className="mt-1 text-xs text-white/45">
                  {selectedMaterial.coverageLabel} per {selectedMaterial.unit.replace(/s$/, "")}
                </p>
              </div>
            </div>
            <p className="py-5 text-sm text-white/70">
              Estimated installation: <span className="text-white">{installationTime}</span>
            </p>
            <a
              href={buildWhatsAppUrl(quoteMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer inline-flex items-center gap-2 bg-[#C48B3B] px-5 py-3 text-sm font-semibold text-[#14110F] transition hover:bg-[#B07A2E]"
            >
              Send Exact Measurement on WhatsApp <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs leading-relaxed text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>GeM Registered • Commercial, Hospital &amp; Wholesale Projects</p>
          <p>Pan-India Material Dispatch</p>
        </div>
      </div>
    </section>
  );
}
