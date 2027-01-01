import { motion } from "motion/react";
import { Clock3, Droplets, MessageCircle, ShieldCheck } from "lucide-react";
import { catalogWhatsAppLink } from "../data/catalog";

export interface Product {
  name: string;
  category: string;
  image: string;
  description: string;
  specification: string;
}

const productRibbons: Record<string, string> = {
  "PVC Panels": "Best for Damp Walls",
  "WPC Panels": "Most Popular",
  "Fluted Panels": "Most Popular",
  "UV Sheets": "Luxury Gloss",
};

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const ribbon = productRibbons[product.name];
  const installationReady = /panel|louver|marble|sheet/i.test(product.name);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -20px", amount: 0.05 }}
      transition={{ duration: 0.3, delay: (index % 6) * 0.015, ease: "easeOut" }}
      className="group relative flex h-full flex-col items-center rounded-2xl border border-[#8B4F1F]/15 bg-white p-3 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-[#C48B3B]/60 hover:shadow-[0_14px_38px_-12px_rgba(196,139,59,0.32)]"
    >
      {ribbon && <span className="absolute left-2 top-2 z-10 rounded-full border border-[#C48B3B]/40 bg-[#14110F]/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#F7F4EF]">{ribbon}</span>}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border-4 border-white shadow-[0_8px_24px_rgba(31,25,22,0.08)]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
      </div>
      <h3 className="mt-4 font-sans text-base font-bold text-[#1F1916]">{product.name}</h3>
      <p className="mt-2 max-w-full text-xs font-semibold leading-relaxed text-[#8B4F1F]">
        {product.specification}
      </p>
      {installationReady && (
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF4EF] px-2 py-1 text-[9px] font-semibold text-[#5C5148]">
            <Droplets size={11} className="text-[#8B4F1F]" /> Waterproof
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF4EF] px-2 py-1 text-[9px] font-semibold text-[#5C5148]">
            <ShieldCheck size={11} className="text-[#8B4F1F]" /> Termite-Proof
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF4EF] px-2 py-1 text-[9px] font-semibold text-[#5C5148]">
            <Clock3 size={11} className="text-[#C48B3B]" /> 1–3 Day Fit
          </span>
        </div>
      )}
      <p className="mt-2 text-xs leading-relaxed text-[#5C5148]">{product.description}</p>
      <a
        href={catalogWhatsAppLink(product.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-gold-shimmer button-sheen mt-auto inline-flex items-center rounded-full bg-[#8B4F1F] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#6E3D16]"
      >
        <MessageCircle size={14} className="mr-2" /> Get Catalog on WhatsApp
      </a>
    </motion.article>
  );
}
