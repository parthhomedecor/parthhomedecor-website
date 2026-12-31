import { MessageCircle } from "lucide-react";
import { catalogWhatsAppLink, products } from "../data/catalog";
import { LegalDisclosure } from "./LegalDisclosure";

export function ProductCatalogSection() {
  return (
    <section id="products" className="bg-[#FAF4EC] py-24 md:py-32">
      <div className="container-luxury">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#8B4F1F]">
              Wall &amp; Ceiling Solutions
            </span>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-[#1F1916] md:text-6xl">
              Practical products for faster, better interiors.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C5148]">
            Waterproof, termite-proof and easy to maintain options, selected for real homes and
            practical installation timelines.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.title}
              className="group overflow-hidden rounded-lg border border-[#E8E3DD] bg-white shadow-[0_16px_45px_-34px_rgba(31,25,22,.45)] transition hover:-translate-y-1 hover:shadow-[0_24px_55px_-30px_rgba(31,25,22,.35)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-xl">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#1F1916] backdrop-blur">
                  {product.price}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-[#1F1916]">{product.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5148]">{product.description}</p>
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  <a
                    href={catalogWhatsAppLink(product.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D9D3CD] px-3 py-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#1F1916] transition hover:border-[#8B4F1F] hover:text-[#8B4F1F]"
                  >
                    <MessageCircle size={14} /> Get Catalog on WhatsApp
                  </a>
                  <a
                    href={`https://wa.me/917017237170?text=${encodeURIComponent(
                      `Hi Parth Home Decor, I want a quote for ${product.title}.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1F1916] px-3 py-3 text-[9px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#6E3D16]"
                  >
                    <MessageCircle size={14} /> Get Quote
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <LegalDisclosure className="mt-6 text-center" />
      </div>
    </section>
  );
}
