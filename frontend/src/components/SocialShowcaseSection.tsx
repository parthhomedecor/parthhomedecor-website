import { Facebook, Instagram, Play, Youtube } from "lucide-react";
import interior1 from "../assets/services/interior-1.png";
import interior2 from "../assets/services/interior-2.png";
import interior3 from "../assets/services/interior-3.png";
import lighting1 from "../assets/services/lighting-1.png";
import pvcPanels from "../assets/products/pvc-panels.png";
import flutedPanels from "../assets/products/fluted-panels.jpg";
import uvSheets from "../assets/products/uv-sheets.png";
import { facebookPageUrl } from "../data/siteConfig";

const instagramUrl = "https://www.instagram.com/parthhomedecor.in/";

const socialCards = [
  { image: interior1, alt: "Luxury living room project", label: "Recent site" },
  { image: pvcPanels, alt: "PVC wall panel project", label: "Panel reveal" },
  { image: interior2, alt: "Premium commercial interior", label: "Studio reel" },
  { image: flutedPanels, alt: "Fluted wall project", label: "Wall story" },
  { image: lighting1, alt: "Architectural lighting", label: "Lighting edit" },
  { image: uvSheets, alt: "UV marble wall", label: "Interior detail" },
];

export function SocialShowcaseSection() {
  return (
    <section id="social-showcase" className="bg-white py-24 md:py-32">
      <div className="container-luxury">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.34em] text-gold-deep">
              Live From Our Showroom &amp; Sites
            </span>
            <h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-espresso-deep md:text-6xl">
              New spaces, finishes and ideas—every week.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Follow the making of practical, durable wall and ceiling projects from start to finish.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {socialCards.map((card, index) => (
            <a
              key={card.alt}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative overflow-hidden rounded-sm bg-espresso-deep ${
                index === 0 || index === 5 ? "aspect-[4/5]" : "aspect-[4/5]"
              }`}
            >
              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/85 via-transparent to-espresso-deep/10" />
              <div className="absolute left-4 top-4 rounded-full border border-white/35 bg-espresso-deep/45 p-2 text-white backdrop-blur">
                <Instagram size={15} />
              </div>
              <div className="absolute right-4 top-4 rounded-full border border-white/35 bg-espresso-deep/45 p-2 text-white backdrop-blur">
                <Play size={14} fill="currentColor" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                  {card.label}
                </span>
                <p className="mt-2 font-display text-lg text-white md:text-xl">@parthhomedecor.in</p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-espresso-deep px-7 py-4 text-xs font-bold uppercase tracking-[0.17em] text-white transition hover:-translate-y-0.5 hover:bg-espresso"
          >
            <Instagram size={16} /> Follow on Instagram (@parthhomedecor.in)
          </a>
          <a
            href={facebookPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.17em] text-espresso-deep transition hover:bg-gold/10"
          >
            <Facebook size={16} /> Follow on Facebook
          </a>
          <a
            href="https://www.youtube.com/@parthhomedecoretawah"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.17em] text-espresso-deep transition hover:bg-gold/10"
          >
            <Youtube size={16} /> YouTube @parthhomedecoretawah
          </a>
        </div>
      </div>
    </section>
  );
}
