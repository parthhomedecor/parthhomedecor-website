import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import { homeConfig } from "../data/homeConfig";
import { useDocumentMetadata } from "../hooks/useDocumentMetadata";
import { HomeVideoPlayer } from "../components/HomeVideoPlayer";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { Reveal } from "../components/Reveal";
import { CommercialBulkStrip, ServiceDispatchStrip } from "../components/ConversionTrustSections";
import { OPEN_LEAD_QUOTE_MODAL_EVENT } from "../lib/events";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import shopExterior from "../assets/about/shop-exterior.png";
import interior1 from "../assets/services/interior-1.png";
import interior3 from "../assets/services/interior-3.png";
import modular1 from "../assets/services/modular-1.png";
import modularKitchen from "../assets/modular-kitchen.png";
import soffitPanels from "../assets/products/soffit-panels.png";
import uvSheets from "../assets/products/uv-sheets.png";
import wpcPanels from "../assets/products/wpc-panels.png";

const heroPhotos = [
  { image: interior1, alt: "Parth Home Decor TV unit wall", tag: "WPC + UV Marble Wall" },
  { image: interior3, alt: "Parth Home Decor false ceiling", tag: "Designer False Ceiling" },
  { image: modular1, alt: "Parth Home Decor modular kitchen", tag: "Modular Kitchen" },
] as const;

const stats = [
  { value: 500, suffix: "+", label: "Spaces Transformed" },
  { value: 2, suffix: " Lakh+", label: "Sq.ft Installed" },
  { value: 360, suffix: "+", label: "5.0★ Google Reviews" },
] as const;

const highlights = [
  { title: "Wall Panels", image: wpcPanels },
  { title: "False Ceilings", image: soffitPanels },
  { title: "TV Units & UV Marble", image: uvSheets },
  { title: "Modular Kitchens & Wardrobes", image: modularKitchen },
] as const;

const projectPhotos = [
  { src: "/images/reviews/review-1.jpg", alt: "Decorative ceiling installation" },
  { src: "/images/reviews/review-2.jpg", alt: "Wall panel and TV unit installation" },
  { src: "/images/reviews/review-3.jpg", alt: "Ceiling and wall finish installation" },
  { src: "/images/reviews/review-4.jpg", alt: "Interior installation in progress" },
] as const;

export default function HomePage() {
  useDocumentMetadata(
    "PVC Wall Panels, WPC Louvers & Modular Interiors in Etawah | Parth Home Decor",
    "PVC Wall Panels, WPC Louvers, UV Marble Sheets, False Ceilings, Modular Kitchens & Wardrobes in Etawah, UP — Parth Home Decor.",
  );

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    requirement: "Wall Panels",
  });
  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        `Hi Parth Home Decor,\nName: ${form.name}\nPhone: ${form.phone}\nCity: ${form.city}\nRequirement: ${form.requirement}`,
      ),
    [form],
  );

  const submitVisit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="overflow-x-hidden">
      <section className="relative overflow-hidden bg-[#FAF4EC] px-0">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMid slice"
        >
          <g fill="none" stroke="#8B4F1F" strokeWidth="2">
            {[...Array(18)].map((_, index) => (
              <path key={index} d={`M${index * 78} 0 L${index * 78 + 120} 700`} />
            ))}
          </g>
        </svg>

        <Reveal className="container-luxury py-8 lg:py-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full border border-[#C48B3B]/50 bg-white px-4 py-2 text-xs font-bold tracking-[0.22em] text-[#8B4F1F]">
                PARTH HOME DECOR • ETAWAH
              </span>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] text-[#1F1916] lg:text-[58px] lg:leading-[1.06] xl:text-[64px]">
                <span className="block">Transform Your</span>
                <span className="relative block w-fit text-[#8B4F1F]">
                  Walls &amp; Ceilings
                  <svg
                    aria-hidden="true"
                    className="absolute -bottom-3 left-0 w-full"
                    viewBox="0 0 420 24"
                  >
                    <path
                      className="curved-accent"
                      d="M5 17 C110 2 285 2 415 14"
                      fill="none"
                      stroke="#C48B3B"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-sm font-bold leading-snug text-[#8B4F1F] sm:text-base lg:text-xl">
                — Plus Modular Kitchens, Wardrobes &amp; Complete Home Interiors
              </p>
              <span className="mt-5 inline-block rounded-md bg-[#1F1916] px-4 py-2 text-sm font-bold tracking-wider text-[#FAF4EC]">
                IN JUST 1–3 DAYS
              </span>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C5148] lg:text-[16px]">
                From 1–3 Day Wall &amp; Ceiling Makeovers to Custom Modular Kitchens,
                Wardrobes, Hardware &amp; Designer Lighting — All Under One Roof.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/estimate"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#8B4F1F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#6E3D16]"
                >
                  Get Free Quote <ArrowRight size={16} />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#8B4F1F] px-5 py-3 text-sm font-bold text-[#8B4F1F] transition hover:bg-[#FAF4EC]"
                >
                  Explore 60+ Samples <ArrowRight size={16} />
                </Link>
              </div>
              <div className="mt-auto grid grid-cols-2 gap-3 border-t border-[#E8DDD0] pt-4 text-left sm:grid-cols-3">
                <p className="text-xs font-semibold text-[#5C5148]">Live material displays</p>
                <p className="text-xs font-semibold text-[#5C5148]">NH-19 Service Road</p>
                <p className="col-span-2 text-xs font-semibold text-[#5C5148] sm:col-span-1">Open daily · 8 AM–10 PM</p>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-stone-100 bg-white p-3 text-center lg:p-4"
                  >
                    <p className="text-xs font-bold text-[#8B4F1F] lg:text-sm">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-xs leading-tight text-[#5C5148]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <span className="mt-4 inline-block rounded-full border border-[#8B4F1F] px-5 py-1.5 text-xs font-semibold tracking-wider text-[#8B4F1F]">
                TRUSTED SINCE 2024
              </span>
            </div>

            <div className="grid h-[190px] grid-cols-12 gap-3 sm:h-[250px] lg:col-span-7 lg:min-h-[480px] xl:min-h-[520px]">
              <div className="group relative col-span-7 h-full overflow-hidden rounded-2xl">
                <img
                  src={heroPhotos[0].image}
                  alt={heroPhotos[0].alt}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/60 bg-white/75 px-3 py-1.5 text-xs font-semibold text-[#1F1916] shadow-sm backdrop-blur-md">
                  {heroPhotos[0].tag}
                </span>
              </div>
              <div className="col-span-5 grid h-full grid-rows-2 gap-3">
                {heroPhotos.slice(1).map((photo) => (
                  <div key={photo.alt} className="group relative h-full overflow-hidden rounded-2xl">
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/60 bg-white/75 px-3 py-1.5 text-xs font-semibold text-[#1F1916] shadow-sm backdrop-blur-md">
                      {photo.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <div className="container-luxury py-2">
        <button
          type="button"
          aria-label="Claim the special offer on WhatsApp"
          onClick={() => window.dispatchEvent(new Event(OPEN_LEAD_QUOTE_MODAL_EVENT))}
          className="phd-offer-ticker overflow-hidden rounded-lg"
        >
          <div className="phd-offer-track" aria-hidden="true">
            {[0, 1, 2, 3].map((copy) => (
              <span key={copy} className="phd-offer-message text-xs font-medium tracking-wide sm:text-sm">
                <span className="animate-pulse rounded-full bg-[#F5D08A] px-2.5 py-1 text-xs font-extrabold tracking-wider text-[#1F1916]">
                  NEW
                </span>
                <span>
                  Special Offer: Wall Makeovers Starting ₹49/sq.ft* • Free Site Visit &amp;
                  Instant Quotation • Direct Showroom Wholesale Prices • Click to Claim on
                  WhatsApp →
                </span>
              </span>
            ))}
          </div>
        </button>
      </div>

      <section className="bg-white px-0 pb-8 pt-10 md:pb-10 md:pt-14">
        <div className="container-luxury grid items-stretch gap-8 xl:grid-cols-2">
          <Reveal className="flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B4F1F]">
              Explore our core solutions
            </span>
            <div className="mt-6 grid grid-cols-2 gap-5">
              {highlights.map((item) => (
                <article key={item.title} className="text-center">
                  <div className="mx-auto aspect-square w-28 overflow-hidden rounded-full border-4 border-[#FAF4EC] bg-[#FAF4EC] shadow-md sm:w-32 lg:h-36 lg:w-36">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="mx-auto mt-3 max-w-[12rem] text-sm font-bold leading-snug text-[#1F1916]">
                    {item.title}
                  </h3>
                </article>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/estimate"
                className="inline-flex items-center gap-2 rounded-full bg-[#C48B3B] px-5 py-3 text-sm font-semibold text-[#1F1916] transition hover:bg-[#D8A653]"
              >
                Get 4-Step Instant Quote <ArrowRight size={16} />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border border-[#8B4F1F] px-5 py-3 text-sm font-semibold text-[#8B4F1F] transition hover:bg-[#FAF4EC]"
              >
                View All 26+ Products <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal className="grid overflow-hidden rounded-3xl border border-[#E8E3DD] bg-[#FAF4EC] shadow-lg lg:grid-cols-2">
            <div className="flex flex-col items-start justify-center p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B4F1F]">
                COMPLETE INTERIOR SOLUTIONS
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-[#1F1916] sm:text-3xl">
                Premium Interiors, Crafted for Everyday Living
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A3F38]">
                Explore wall panels, false ceilings, modular kitchens, wardrobes and
                designer lighting at our Etawah showroom.
              </p>
              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8B4F1F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6E3D16]"
              >
                Explore Our Catalog <ArrowRight size={16} />
              </Link>
            </div>
            <div className="aspect-[4/3] bg-white p-3 sm:p-4 lg:aspect-auto lg:min-h-[360px]">
              <img
                src={shopExterior}
                alt="Parth Home Decor showroom building"
                loading="lazy"
                decoding="async"
                className="h-full min-h-[240px] w-full rounded-xl object-cover object-center lg:min-h-[328px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FAF4EC] px-0 py-8 md:py-10">
        <Reveal className="container-luxury">
          <div className="mx-auto max-w-5xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B4F1F]">
              REAL TRANSFORMATION
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#1F1916] md:text-4xl">
              Before &amp; After Makeover
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5C5148] sm:text-base">
              Drag the slider to see how bare walls transform into a luxury TV unit &amp;
              panel feature wall
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-5xl">
            <div className="rounded-2xl bg-white p-1.5 shadow-lg sm:p-2">
              <BeforeAfterSlider />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-white px-0 py-12 md:py-16">
        <Reveal className="container-luxury">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <article className="flex h-full flex-col rounded-2xl border border-[#E8DDD0] bg-white p-5 shadow-lg lg:col-span-8">
              <HomeVideoPlayer
                src={homeConfig.videos.showroom}
                poster={shopExterior}
                title="Experience Our Etawah Showroom"
                fallback="Showroom Tour Coming Soon"
              />
              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#1F1916] sm:text-2xl">
                    Experience Our Etawah Showroom
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5148]">
                    N.H.19 Service Road, Bharthana Chauraha • Open Daily 8 AM – 10 PM
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event(OPEN_LEAD_QUOTE_MODAL_EVENT))
                  }
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#8B4F1F] px-4 py-2.5 text-sm font-semibold text-[#8B4F1F] transition hover:bg-[#FAF4EC] sm:self-auto"
                >
                  Book a Showroom Visit <ArrowRight size={16} />
                </button>
              </div>
            </article>

            <article className="flex h-full flex-col items-center rounded-2xl border border-[#E8DDD0] bg-white p-5 text-center shadow-lg lg:col-span-4">
              <HomeVideoPlayer
                src={homeConfig.videos.instagramReel}
                poster={shopExterior}
                title="Latest Parth Home Decor Instagram reel"
                fallback="Instagram Reel Coming Soon"
                instagram
                aspectClassName="aspect-[9/16] mx-auto w-full max-w-[270px] shadow-md"
              />
              <p className="mt-5 text-base font-bold text-[#8B4F1F]">
                @parth__home_decor_etwah
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5C5148]">
                Watch our latest real site installations, panel textures &amp; lighting ideas
              </p>
              <a
                href="https://www.instagram.com/parth__home_decor_etwah/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1F1916] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8B4F1F]"
              >
                Follow on Instagram <ArrowRight size={16} />
              </a>
            </article>
          </div>
        </Reveal>
      </section>

      <CommercialBulkStrip />

      <section className="bg-[#FAF4EC] px-0 py-12 md:py-16">
        <Reveal className="container-luxury">
          <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-[#E8DDD0] bg-white p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <h2 className="font-display text-xl font-bold text-[#1F1916] sm:text-2xl">
                Recent Etawah Installations
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span
                  role="img"
                  aria-label="Google"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DDD0] bg-[#FAF4EC] text-lg font-extrabold text-[#8B4F1F]"
                >
                  G
                </span>
                <span className="text-sm font-bold text-[#1F1916]">5.0</span>
                <span className="flex items-center gap-0.5 text-[#C48B3B]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} size={15} fill="currentColor" />
                  ))}
                </span>
                <span className="rounded-full border border-[#E8DDD0] bg-[#FAF4EC] px-3 py-1.5 text-xs font-semibold text-[#5C5148]">
                  360+ Verified Google Reviews
                </span>
              </div>
              <p className="mt-2 text-sm text-[#5C5148]">
                Explore local project photos, then read customer feedback on Google.
              </p>
            </div>
            <div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Parth+Home+Decor%2C+Near+Bharthana+Chauraha%2C+Etawah%2C+Uttar+Pradesh+206001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B4F1F] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6E3D16]"
              >
                Read All Google Reviews <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projectPhotos.map((photo) => (
              <article
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-[#E8DDD0] bg-white p-3"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#FAF4EC]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="px-2 pb-1 pt-3 text-sm font-semibold text-[#1F1916]">
                  {photo.alt}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="book-visit" className="bg-[#FAF4EC] px-0 py-12 pb-24 md:py-14 md:pb-16">
        <Reveal className="container-luxury">
          <div className="grid overflow-hidden rounded-3xl shadow-xl lg:grid-cols-2">
            <div className="home-visit-intro p-6 text-white sm:p-8 lg:p-10">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C48B3B]">
                START WITH A FREE VISIT
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">
                Book a Free Site Visit
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75">
                Get expert measurements, explore materials in your space, and receive a clear
                estimate from our team.
              </p>
              <ul className="mt-6 space-y-3 text-sm font-medium text-white/90">
                {[
                  "Free Doorstep Measurement",
                  "Live Material Samples",
                  "Instant Wholesale Estimate",
                ].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <Check size={17} className="shrink-0 text-[#C48B3B]" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="tel:+917017237170"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C48B3B] px-4 py-3 text-sm font-semibold text-[#F5D08A] transition hover:bg-[#C48B3B]/10"
                >
                  <Phone size={16} /> Call +91 7017237170
                </a>
                <a
                  href="https://wa.me/917017237170"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#8B4F1F] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#6E3D16]"
                >
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 lg:p-10">
              <h3 className="font-display text-xl font-bold text-[#1F1916] sm:text-2xl">
                Get your free quotation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5148]">
                Share a few details and we’ll get back to you on WhatsApp.
              </p>
              <form onSubmit={submitVisit} data-analytics-whatsapp className="mt-5 grid gap-3 sm:grid-cols-2">
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Full Name"
                  autoComplete="name"
                  className="min-w-0 rounded-xl border border-[#E8DDD0] px-4 py-3 text-sm outline-none transition focus:border-[#8B4F1F] focus:ring-2 focus:ring-[#8B4F1F]/20"
                />
                <input
                  required
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  placeholder="Mobile Number"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  className="min-w-0 rounded-xl border border-[#E8DDD0] px-4 py-3 text-sm outline-none transition focus:border-[#8B4F1F] focus:ring-2 focus:ring-[#8B4F1F]/20"
                />
                <input
                  required
                  value={form.city}
                  onChange={(event) => setForm({ ...form, city: event.target.value })}
                  placeholder="City"
                  autoComplete="address-level2"
                  className="min-w-0 rounded-xl border border-[#E8DDD0] px-4 py-3 text-sm outline-none transition focus:border-[#8B4F1F] focus:ring-2 focus:ring-[#8B4F1F]/20"
                />
                <select
                  value={form.requirement}
                  onChange={(event) => setForm({ ...form, requirement: event.target.value })}
                  className="min-w-0 rounded-xl border border-[#E8DDD0] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#8B4F1F] focus:ring-2 focus:ring-[#8B4F1F]/20"
                >
                  {[
                    "Wall Panels",
                    "False Ceiling",
                    "Modular Kitchen",
                    "Wardrobe & Hardware",
                    "Selective Lighting",
                    "Full Home Interior",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B4F1F] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#6E3D16] sm:col-span-2"
                >
                  Get Free Quotation on WhatsApp <ArrowRight size={17} />
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </section>
      <ServiceDispatchStrip />
    </main>
  );
}
