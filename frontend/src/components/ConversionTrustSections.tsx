import { Check, MessageCircle, Ruler, ShieldCheck, Star, Store, Wrench } from "lucide-react";

const processSteps = [
  { title: "Free Site Visit & Measurement", icon: Ruler },
  { title: "Live Material Selection", icon: Store },
  { title: "Dust-Free 1–3 Day Installation", icon: Wrench },
  { title: "Handover & Support", icon: Check },
];

const trustReasons = [
  {
    title: "Direct Wholesale Showroom Rates",
    description: "Explore materials in person and get a clear, project-based quote.",
    icon: Store,
  },
  {
    title: "Waterproof & Termite-Resistant Options",
    description: "Product performance varies by material; we confirm specifications before you order.",
    icon: ShieldCheck,
  },
  {
    title: "Clean 1–3 Day Installation",
    description: "Many standard wall and ceiling makeovers finish in 1–3 days after site readiness.",
    icon: Wrench,
  },
  {
    title: "5.0★ Rated • 360+ Verified Google Reviews",
    description: "Read customer reviews and visit our Etawah showroom.",
    icon: Star,
  },
];

const bulkQuote =
  "https://wa.me/917017237170?text=" +
  encodeURIComponent("Hi Parth Home Decor, please share a bulk / commercial project quotation.");

export function ProjectProcessStrip() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container-luxury">
        <header className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B4F1F]">How It Works</span>
          <h2 className="mt-3 font-sans text-2xl font-bold text-[#1F1916] sm:text-3xl">A clear process, from visit to handover</h2>
        </header>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map(({ title, icon: Icon }, index) => (
            <li key={title} className="relative flex min-h-24 items-center gap-3 rounded-xl border border-[#E8DDD0] bg-[#FAF4EC] p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F1916] text-sm font-bold text-[#C48B3B]">
                0{index + 1}
              </span>
              <div className="min-w-0">
                <Icon size={17} className="mb-1 text-[#8B4F1F]" />
                <p className="text-sm font-semibold leading-snug text-[#1F1916]">{title}</p>
              </div>
              {index < processSteps.length - 1 && (
                <span aria-hidden="true" className="absolute -right-2 z-10 hidden text-[#C48B3B] lg:block">→</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhyChooseGrid() {
  return (
    <section className="bg-[#FAF4EC] py-12 md:py-16">
      <div className="container-luxury">
        <header className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B4F1F]">Why Parth Home Decor</span>
          <h2 className="mt-3 font-sans text-2xl font-bold text-[#1F1916] sm:text-3xl">Local guidance, dependable execution</h2>
        </header>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustReasons.map(({ title, description, icon: Icon }) => (
            <article key={title} className="rounded-xl border border-[#E8DDD0] bg-white p-5 shadow-sm">
              <Icon size={22} className="text-[#8B4F1F]" />
              <h3 className="mt-3 font-sans text-base font-bold leading-snug text-[#1F1916]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5148]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CommercialBulkStrip() {
  return (
    <section className="bg-[#1F1916] py-10 text-white md:py-12">
      <div className="container-luxury flex flex-col gap-6 rounded-2xl border border-[#C48B3B]/35 bg-[#1F1916] sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C48B3B]">GeM REGISTERED</span>
          <h2 className="mt-2 font-sans text-xl font-bold leading-snug sm:text-2xl">
            Commercial, Hospital &amp; Wholesale Bulk Projects (GeM Registered)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            Special wholesale pricing &amp; fast execution for Hospitals, Clinics, Offices, Schools,
            Showrooms &amp; Contractors across Etawah, Kanpur, Agra &amp; nearby regions.
          </p>
        </div>
        <a
          href={bulkQuote}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C48B3B] px-5 py-3 text-sm font-bold text-[#1F1916] transition hover:bg-[#D8A653]"
        >
          Request Bulk / Commercial Quote on WhatsApp →
          <MessageCircle size={16} />
        </a>
      </div>
    </section>
  );
}
