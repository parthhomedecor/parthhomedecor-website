import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import shopExterior from "../assets/about/shop-exterior.png";
import shopBuilding from "../assets/about/shop.jpg";
import showroomCounter from "../assets/about/counter.png";
import showroomDisplay from "../assets/about/Screenshot 2026-06-29 114335.png";
import interiorDisplay from "../assets/services/interior-1.png";

const slides = [
  {
    image: shopExterior,
    alt: "Parth Home Decor multi-storey showroom building",
  },
  {
    image: shopBuilding,
    alt: "Parth Home Decor showroom facade",
  },
  {
    image: showroomCounter,
    alt: "Parth Home Decor showroom reception and display counter",
  },
  {
    image: showroomDisplay,
    alt: "Parth Home Decor showroom interior display",
  },
  {
    image: interiorDisplay,
    alt: "Parth Home Decor interior wall and ceiling display",
  },
] as const;

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const showPrevious = () => {
    setCurrent((value) => (value - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setCurrent((value) => (value + 1) % slides.length);
  };

  return (
    <section
      aria-label="Parth Home Decor showroom"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[76vh] min-h-[500px] w-full max-h-[660px] overflow-hidden bg-[#1F1916]"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.alt}
          aria-hidden={index !== current}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            fetchPriority={index === 0 ? "high" : "auto"}
            className={`h-full w-full object-cover object-center ${
              index === current
                ? index % 2 === 0
                  ? "hero-ken-burns-in"
                  : "hero-ken-burns-out"
                : ""
            }`}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-[1360px] px-5 lg:px-8">
          <div className="max-w-3xl text-white">
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#C48B3B] md:text-sm">
              Parth Home Decor · Etawah
            </p>
            <h1 className="mt-5 font-sans text-4xl font-bold leading-[1.08] text-white md:text-6xl lg:text-[72px]">
              Transform Your Walls &amp; Ceilings
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              Premium PVC, WPC, Fluted, UV Marble &amp; False Ceiling solutions for homes,
              offices and commercial spaces.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="rounded-full bg-[#8B4F1F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#723F17]"
              >
                Explore Catalog
              </Link>
              <a
                href="https://wa.me/917017237170?text=Hi%20Parth%20Home%20Decor%2C%20I%20want%20to%20book%20a%20free%20site%20visit."
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/80 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#1F1916]"
              >
                Book Free Site Visit
              </a>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous hero image"
        onClick={showPrevious}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/35 bg-black/20 p-3 text-white backdrop-blur-sm transition hover:bg-white hover:text-[#1F1916] md:left-7"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        aria-label="Next hero image"
        onClick={showNext}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/35 bg-black/20 p-3 text-white backdrop-blur-sm transition hover:bg-white hover:text-[#1F1916] md:right-7"
      >
        <ChevronRight size={22} />
      </button>

      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.alt}
            type="button"
            aria-label={`Show hero image ${index + 1}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
            className={`h-1.5 rounded-full transition-all ${
              index === current ? "w-8 bg-[#C48B3B]" : "w-3 bg-white/55 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
