import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { PageShell, SectionHeading } from "../components/PageShell";
import { ProductCard } from "../components/ProductCard";
import { products, categoryGroups, type CategoryGroup } from "../data/siteData";
import { useDocumentMetadata } from "../hooks/useDocumentMetadata";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { LuxuryMarquee } from "../components/LuxuryMarquee";
import { AmbientAccents } from "../components/AmbientAccents";

const materialComparisons = [
  {
    material: "PVC Panels",
    waterproof: "100% Yes",
    termiteProof: "Yes",
    size: '10" & 12" × 10 ft (5–10 mm)',
    bestFor: "Full Rooms & False Ceilings",
    budget: "Value Starter (₹)",
  },
  {
    material: "WPC Louvers",
    waterproof: "100% Yes",
    termiteProof: "Yes",
    size: '6" & 6.5" × 9.5 ft (17 / 23 / 24 mm)',
    bestFor: "TV Units & Feature Walls",
    budget: "Classic Mid-Range (₹₹)",
  },
  {
    material: "High-Gloss UV Marble Sheet & Rolls",
    waterproof: "100% Yes",
    termiteProof: "Yes",
    size: "4 × 8 ft Sheet (32 sq.ft, 3–4 mm) / 4 × 10 ft Roll (40 sq.ft, 1.8–3 mm)",
    bestFor: "Living Rooms, Lobbies & Backdrops",
    budget: "Classic Mid-Range (₹₹)",
  },
  {
    material: "Charcoal & Fluted Panels",
    waterproof: "100% Yes",
    termiteProof: "Yes",
    size: 'Charcoal: 5" / 5.5" × 8 / 9.5 ft, 8 × 2 / 8 × 4 ft sheets (10–12 mm); Fluted: 10" / 12" × 10 ft (10–16 mm)',
    bestFor: "Bedrooms, Offices & Luxury Accents",
    budget: "Grand Designer (₹₹₹)",
  },
] as const;

const materialSwatches = [
  { name: "Walnut Wood", color: "#5C4033" },
  { name: "Warm Teak", color: "#8B4F1F" },
  { name: "Ivory Marble", color: "#FAF4EC" },
  { name: "Charcoal Matte", color: "#1F1916" },
  { name: "Champagne Gold", color: "#C48B3B" },
] as const;

export default function ProductsPage() {
  useDocumentMetadata(
    "Our Products — Parth Home Decor",
    "Explore our complete catalogue: interior panels, modular solutions and designer lighting.",
  );

  const [filter, setFilter] = useState<CategoryGroup>("All");
  const filtered = useMemo(
    () => (filter === "All" ? products : products.filter((p) => p.group === filter)),
    [filter],
  );

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#14110F] text-[#F7F4EF]">
        <AmbientAccents />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(196,139,59,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(196,139,59,.55) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(196,139,59,.2), transparent 68%)" }}
        />
        <div className="container-luxury relative z-10 py-10 md:py-16">
          <motion.span
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-xs uppercase tracking-[0.3em] text-[#C48B3B]"
          >
            Our Catalogue
          </motion.span>
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-5 max-w-4xl font-display text-4xl text-balance text-[#F7F4EF] md:text-5xl lg:text-7xl"
          >
            Materials and pieces chosen with intention.
          </motion.h1>
          <motion.p
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mt-6 max-w-2xl text-[#F7F4EF]/75"
          >
            From fluted oak panels to architectural chandeliers — every product in our catalogue is
            selected for craft, longevity and aesthetic precision.
          </motion.p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3" aria-label="Popular material shades">
            <span className="text-xs font-semibold text-[#F7F4EF]/75">Popular showroom shades</span>
            {materialSwatches.map((swatch) => (
              <span key={swatch.name} className="inline-flex items-center gap-2 text-xs font-medium text-[#F7F4EF]">
                <span
                  aria-label={swatch.name}
                  title={swatch.name}
                  className="h-5 w-5 rounded-full border border-white/25 shadow-sm"
                  style={{ backgroundColor: swatch.color }}
                />
                {swatch.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <LuxuryMarquee variant="products" />

      <section className="bg-white py-12 md:py-16" aria-labelledby="panel-comparison-title">
        <div className="container-luxury">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B4F1F]">
              Choose with confidence
            </span>
            <h2
              id="panel-comparison-title"
              className="mt-3 font-display text-2xl font-bold text-[#1F1916] sm:text-3xl"
            >
              PVC vs WPC vs UV Marble vs Charcoal
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C5148]">
              Compare common sizes, applications and budget ranges before choosing a finish.
            </p>
          </div>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E8DDD0]">
            <table className="w-full min-w-[1040px] border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of PVC, WPC, UV marble, charcoal and fluted panels</caption>
              <thead className="bg-[#1F1916] text-[#FAF4EC]">
                <tr>
                  {["Material", "Waterproof & Seelan-Safe", "Termite-Proof", "Standard Size", "Best For", "Budget"].map((heading) => (
                    <th key={heading} scope="col" className="px-5 py-4 font-semibold">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {materialComparisons.map((material) => (
                  <tr key={material.material} className="border-t border-[#E8DDD0] odd:bg-white even:bg-[#FAF4EC]">
                    <th scope="row" className="px-5 py-4 font-semibold text-[#1F1916]">
                      {material.material}
                    </th>
                    <td className="px-5 py-4 text-[#5C5148]">{material.waterproof}</td>
                    <td className="px-5 py-4 text-[#5C5148]">{material.termiteProof}</td>
                    <td className="px-5 py-4 text-[#5C5148]">{material.size}</td>
                    <td className="px-5 py-4 text-[#5C5148]">{material.bestFor}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#8B4F1F]">{material.budget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-center">
            <a
              href={buildWhatsAppUrl("Hi Parth Home Decor, please help me choose the right material for my wall.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer inline-flex items-center justify-center rounded-full bg-[#8B4F1F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6E3D16]"
            >
              Not Sure Which Material Fits Your Wall? Ask on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="container-luxury py-16">
        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-6">
          {categoryGroups.map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`relative rounded-full px-4 py-2 md:px-6 md:py-2.5 text-xs font-medium uppercase tracking-[0.2em] transition-all ${
                  active
                    ? "bg-charcoal text-ivory"
                    : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            );
          })}
          <span className="basis-full text-right md:basis-auto md:ml-auto text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {filtered.length} products
          </span>
        </div>

        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-10 grid grid-cols-2 gap-8 text-center sm:grid-cols-3 lg:grid-cols-4 lg:[&>*:nth-child(25)]:col-start-2"
        >
          {filtered.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </motion.div>
      </section>

      {/* Section breakdown */}
      <section className="bg-secondary/50 py-28">
        <div className="container-luxury">
          <SectionHeading eyebrow="At a glance" title="Everything you need, under one roof." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Interior Products",
                items: [
                  "PVC · WPC · Fluted Panels",
                  "Charcoal · Soffit · 3D Panels",
                  "UV Sheets & Rolls",
                  "Mosaic · Wallpaper · PU Stone",
                  "Vertical Gardens",
                  "Wooden Flooring",
                ],
              },
              {
                title: "Modular Solutions",
                items: [
                  "Ply Board",
                  "HDHMR",
                  "Laminates",
                  "Acrylic",
                  "Glass Work",
                  "Aluminium Solutions",
                ],
              },
              {
                title: "Lighting Collection",
                items: [
                  "Fancy Lights",
                  "Chandeliers",
                  "LED Panels",
                  "Profile Lights",
                  "COB Lights",
                ],
              },
            ].map((g, i) => (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-sm border border-border bg-card p-8"
              >
                <h3 className="font-display text-xl">{g.title}</h3>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-start gap-2 before:mt-2 before:block before:h-px before:w-3 before:shrink-0 before:bg-accent"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
