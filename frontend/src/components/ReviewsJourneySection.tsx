import { MessageCircle, Ruler, Sparkles, Timer, UserCheck } from "lucide-react";

const journey = [
  { icon: Sparkles, title: "Material & Shade Advice", text: "Compare finishes, colours and practical options." },
  { icon: Ruler, title: "Instant Quotation", text: "Understand area, material and add-on costs." },
  { icon: UserCheck, title: "Free Site Visit", text: "A practical measurement and site check." },
  { icon: Timer, title: "2–3 Day Installation", text: "Fast, clean execution with a neat handover." },
];

export function ReviewsJourneySection() {
  return (
    <section id="reviews" className="bg-[#FAF4EC] py-24 md:py-32">
      <div className="container-luxury">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8B4F1F]">
              Google Reviews
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-[#1F1916] md:text-5xl">
              5.0★ from 360+ reviews.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#5C5148]">
              Clear advice, practical material choices and installations that keep the customer informed.
            </p>
            <div className="mt-8 rounded-lg border border-[#E8E3DD] bg-white p-6">
              <p className="text-3xl font-bold text-[#8B4F1F]">5.0★</p>
              <p className="mt-3 text-base font-semibold text-[#1F1916]">
                Rated by 360+ Google reviewers
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Parth+Home+Decor%2C+Near+Bharthana+Chauraha%2C+Etawah%2C+Uttar+Pradesh+206001"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#8B4F1F] px-4 py-3 text-sm font-semibold text-[#8B4F1F] transition hover:bg-[#FAF4EC]"
              >
                Read Google Reviews <MessageCircle size={15} />
              </a>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8B4F1F]">
              Your Interior Journey
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-[#1F1916] md:text-5xl">
              From a first idea to a finished room.
            </h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {journey.map((item, index) => (
                <div key={item.title} className="rounded-lg border border-[#E8E3DD] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <item.icon size={22} strokeWidth={1.7} className="text-[#8B4F1F]" />
                    <span className="font-display text-2xl text-[#D9D3CD]">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl text-[#1F1916]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5148]">{item.text}</p>
                </div>
              ))}
            </div>
            <a
              href="https://wa.me/917017237170?text=Hi%20Parth%20Home%20Decor%2C%20I%20want%20to%20start%20my%20interior%20journey."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#1F1916] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white"
            >
              <MessageCircle size={15} /> Start on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
