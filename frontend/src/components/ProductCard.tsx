import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { catalogWhatsAppLink } from "../data/catalog";

export interface Product {
  name: string;
  category: string;
  image: string;
  description: string;
  specification: string;
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -20px", amount: 0.05 }}
      transition={{ duration: 0.3, delay: (index % 6) * 0.015, ease: "easeOut" }}
      className="group flex h-full flex-col items-center text-center"
    >
      <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-[0_8px_24px_rgba(31,25,22,0.08)] sm:h-44 sm:w-44">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
      </div>
      <h3 className="mt-4 font-sans text-base font-bold text-[#1F1916]">{product.name}</h3>
      <span className="mt-2 rounded-full border border-[#E8DDD0] bg-[#FAF4EC] px-3 py-1 text-[10px] font-semibold leading-snug text-[#8B4F1F]">
        {product.specification}
      </span>
      <p className="mt-2 text-xs leading-relaxed text-[#5C5148]">{product.description}</p>
      <a
        href={catalogWhatsAppLink(product.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="button-sheen mt-auto inline-flex items-center rounded-full bg-[#8B4F1F] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#6E3D16]"
      >
        <MessageCircle size={14} className="mr-2" /> Get Catalog on WhatsApp
      </a>
    </motion.article>
  );
}
