import { useRef } from "react";
import { ArrowRight, ShieldCheck, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { HomeVideoPlayer } from "../components/HomeVideoPlayer";
import { HomeBentoGrid, WallPanelCalculator } from "../components/HomeLuxuryShowcase";
import { useDocumentMetadata } from "../hooks/useDocumentMetadata";
import { homeConfig } from "../data/homeConfig";
import interiorPoster from "../assets/services/interior-2.png";
import { LuxuryMarquee } from "../components/LuxuryMarquee";
import { RoomHotspotShowcase } from "../components/RoomHotspotShowcase";
import { AmbientAccents } from "../components/AmbientAccents";

const reviewPhotos = [
  { src: "/images/reviews/review-1.jpg", alt: "Decorative ceiling installation in Etawah" },
  { src: "/images/reviews/review-2.jpg", alt: "Wall panel and TV unit installation in Etawah" },
  { src: "/images/reviews/review-3.jpg", alt: "Ceiling and wall finish installation in Etawah" },
  { src: "/images/reviews/review-4.jpg", alt: "Installer completing an interior ceiling project in Etawah" },
] as const;

const heroStats = [
  "500+ Spaces Transformed",
  "2 Lakh+ Sq.ft Installed",
  "5.0★ (360+ Google Reviews)",
  "Since 2024",
] as const;

export default function HomePage() {
  const showroomVideoRef = useRef<HTMLVideoElement>(null);

  useDocumentMetadata(
    "PVC Wall Panels, WPC Louvers & Modular Interiors in Etawah | Parth Home Decor",
    "PVC Wall Panels, WPC Louvers, UV Marble Sheets, False Ceilings, Modular Kitchens & Wardrobes in Etawah, UP — Parth Home Decor.",
  );

  return (
    <main className="overflow-x-hidden">
      <section
        className="relative isolate flex min-h-[88vh] items-end overflow-hidden bg-[#14110F] text-white"
        aria-labelledby="home-title"
      >
        <img
          src="/images/before-after/after.jpg"
          alt="Warm walnut and UV marble living room makeover by Parth Home Decor"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#14110F]/85 via-[#14110F]/55 to-[#14110F]/40"
        />
        <div className="container-luxury grid min-h-[88vh] w-full grid-cols-1 items-end gap-x-8 pb-8 pt-28 xl:grid-cols-[minmax(0,1fr)_280px]">
          <div className="max-w-4xl pb-8 sm:pb-10 xl:pb-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#E5C998]">
              PARTH HOME DECOR • ETAWAH
            </p>
            <h1
              id="home-title"
              className="mt-5 max-w-4xl font-display text-5xl font-normal leading-[1.05] text-white sm:text-6xl md:text-7xl lg:max-w-[calc(100vw-23rem)] lg:text-8xl"
            >
              Walls &amp; Interiors,
              <br />
              Crafted to Last.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              WPC Louvers, UV Marble, False Ceilings &amp; Modular Kitchens — Installed in
              1–3 Days.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/services"
                className="btn-gold-shimmer inline-flex items-center gap-2 bg-[#F7F4EF] px-5 py-3 text-sm font-medium text-[#14110F] transition hover:bg-white"
              >
                Explore 66 Designs <ArrowRight size={16} />
              </Link>
              <Link
                to="/estimate"
                className="btn-gold-shimmer inline-flex items-center gap-2 border border-white/40 px-5 py-3 text-sm font-medium text-white transition hover:border-white hover:bg-white/10"
              >
                Get Instant Quote <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <aside className="hidden flex-col justify-end gap-3 pb-10 xl:flex">
            {[
              { text: "5.0 Google Rating · 360+ Verified Reviews", icon: <Star size={15} fill="currentColor" /> },
              { text: "1–3 Day Clean Installation", icon: <Zap size={15} /> },
              { text: "100% Waterproof & Termite-Proof", icon: <ShieldCheck size={15} /> },
            ].map((badge, index) => (
              <div
                key={badge.text}
                className="animate-float-slow flex items-center gap-2.5 rounded-full border border-[#C48B3B]/40 bg-[#14110F]/70 px-4 py-3 text-xs font-medium text-[#F7F4EF] shadow-lg backdrop-blur-md"
                style={{ animationDelay: `${index * 1.2}s` }}
              >
                <span className="shrink-0 text-[#C48B3B]">{badge.icon}</span>
                <span>{badge.text}</span>
              </div>
            ))}
          </aside>

          <div className="grid grid-cols-2 border-t border-white/30 xl:col-span-2 sm:grid-cols-4">
            {heroStats.map((stat, index) => (
              <p
                key={stat}
                className={`py-4 text-xs leading-relaxed text-white/85 sm:px-4 sm:text-sm ${
                  index % 2 === 0 ? "pr-3" : "border-l border-white/20 pl-4"
                } ${index >= 2 ? "border-t border-white/20 sm:border-t-0" : ""} ${
                  index > 0 && index % 2 === 0 ? "sm:border-l" : ""
                }`}
              >
                {stat}
              </p>
            ))}
          </div>
        </div>
      </section>

      <LuxuryMarquee />
      <HomeBentoGrid />
      <RoomHotspotShowcase />

      <section
        className="relative overflow-hidden bg-[#F7F4EF] px-0 py-14 lg:py-20"
        aria-labelledby="transformation-title"
      >
        <AmbientAccents />
        <div className="container-luxury relative z-10">
          <div className="mx-auto mb-7 max-w-5xl">
            <span className="text-xs uppercase tracking-[0.24em] text-[#6E655D]">
              Before &amp; after
            </span>
            <h2
              id="transformation-title"
              className="mt-3 font-display text-4xl font-normal text-[#14110F] md:text-5xl"
            >
              Transformation, in every detail.
            </h2>
            <p className="mt-3 text-sm text-[#6E655D] sm:text-base">
              Plain Bare Wall → Complete Turnkey Finish in 48 Hours.
            </p>
          </div>
          <div className="mx-auto max-w-5xl border border-[#14110F]/10 bg-white p-2 sm:p-4">
            <div className="mx-auto max-w-[854px]">
              <BeforeAfterSlider />
            </div>
          </div>
        </div>
      </section>

      <WallPanelCalculator />

      <section
        id="book-visit"
        className="scroll-mt-24 bg-white px-0 py-14 lg:py-20"
        aria-labelledby="showroom-reviews-title"
      >
        <div className="container-luxury">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-[#6E655D]">
              Visit us in Etawah
            </p>
            <h2
              id="showroom-reviews-title"
              className="mt-3 font-display text-4xl font-normal text-[#14110F] md:text-5xl"
            >
              A closer look at the showroom.
            </h2>
          </div>

          <div className="mx-auto mt-7 grid max-w-6xl grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h3 className="mb-3 font-display text-2xl text-[#14110F]">Showroom Tour</h3>
              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#14110F]/10 bg-[#14110F] p-1">
                <video
                  ref={showroomVideoRef}
                  src="/videos/showroom-tour.mp4"
                  controls
                  muted
                  playsInline
                  preload="none"
                  onLoadedData={() => {
                    const video = showroomVideoRef.current;
                    if (video && video.currentTime < 1) {
                      video.currentTime = 4;
                    }
                  }}
                  className="h-full w-full rounded-2xl object-contain"
                  aria-label="Parth Home Decor showroom tour"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#6E655D]">
                <p>NH-19 Service Road, Near Bharthana Chauraha, Etawah, Uttar Pradesh 206001</p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border-b border-[#B88A44] pb-1 text-[#14110F] transition hover:text-[#6E655D]"
                >
                  Plan a visit <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <h3 className="mb-3 font-display text-2xl text-[#14110F]">
                Instagram Reel
              </h3>
              <div className="mx-auto aspect-[9/16] max-h-[520px] w-full max-w-[292px] bg-[#14110F] lg:mx-0">
                <HomeVideoPlayer
                  src={homeConfig.videos.instagramReel}
                  poster={interiorPoster}
                  title="Parth Home Decor Instagram reel"
                  fallback="Instagram reel coming soon"
                  instagram
                  aspectClassName="h-full w-full rounded-2xl"
                />
              </div>
              <div className="mt-4 pt-6">
                <a
                  href="https://www.instagram.com/parthhomedecor.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-auto flex w-full max-w-[320px] items-center justify-center gap-2 rounded-lg bg-[#C48B3B] px-5 py-3 text-sm font-semibold text-[#14110F] transition hover:bg-[#B07A2E] lg:mx-0 lg:max-w-[340px]"
                >
                  Follow @parthhomedecor.in <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#14110F]/10 pt-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#6E655D]">
                  From our projects
                </p>
                <h3 className="mt-2 font-display text-3xl font-normal text-[#14110F] sm:text-4xl">
                  360+ 5★ Google Reviews
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="flex gap-1 text-[#B88A44]"
                  role="img"
                  aria-label="Rated 5 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} size={15} fill="currentColor" />
                  ))}
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Parth+Home+Decor%2C+Near+Bharthana+Chauraha%2C+Etawah%2C+Uttar+Pradesh+206001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-[#B88A44] pb-1 text-sm text-[#14110F] transition hover:text-[#6E655D]"
                >
                  Read All 360+ Google Reviews <ArrowRight size={15} />
                </a>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
              {reviewPhotos.map((photo) => (
                <div
                  key={photo.src}
                  className="aspect-[4/3] overflow-hidden border border-[#14110F]/10 bg-[#F7F4EF]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-[#14110F]/10 pt-6 sm:mt-12 sm:flex sm:items-center sm:justify-between sm:gap-5">
            <h3 className="font-display text-2xl text-[#14110F] sm:text-3xl">
              Serving Etawah, nearby districts &amp; Pan-India
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6E655D] sm:mt-0 sm:text-right">
              Turnkey installation across nearby districts • All-India material dispatch
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Service areas and dispatch">
            {["Etawah", "Bharthana", "Saifai", "Jaswantnagar", "Auraiya", "Ajitmal", "Mainpuri", "Firozabad", "Kannauj", "Bhind", "Pan-India Dispatch"].map((district) => (
              <span key={district} className="rounded-full border border-[#14110F]/10 bg-[#F7F4EF] px-3 py-1.5 text-xs font-medium text-[#5C5148]">
                {district}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
