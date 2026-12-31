import { useState } from "react";
import { ChevronLeft, ChevronRight, MessageCircle, Ruler, Sparkles, Timer, UserCheck } from "lucide-react";

const reviews = [
  { name: "Rahul Sharma", text: "The PVC wall panels were finished neatly and the team completed the work in just two days.", rating: "5.0" },
  { name: "Neha Gupta", text: "Clear quotation, helpful shade advice and a very clean false-ceiling installation.", rating: "5.0" },
  { name: "Amit Verma", text: "The TV unit wall looks premium and the waterproof panels are easy to maintain.", rating: "5.0" },
];

const journey = [
  { icon: Sparkles, title: "Material & Shade Advice", text: "Compare finishes, colours and practical options." },
  { icon: Ruler, title: "Instant Quotation", text: "Understand area, material and add-on costs." },
  { icon: UserCheck, title: "Free Site Visit", text: "A practical measurement and site check." },
  { icon: Timer, title: "2–3 Day Installation", text: "Fast, clean execution with a neat handover." },
];

export function ReviewsJourneySection() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const currentReview = reviews[reviewIndex];

  const move = (direction: number) => {
    setReviewIndex((current) => (current + direction + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="bg-[#FAF4EC] py-24 md:py-32">
      <div className="container-luxury">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#8B4F1F]">
              Google Reviews
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-[#1F1916] md:text-5xl">
              5.0★ from 360+ reviews.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#5C5148]">
              Clear advice, practical material choices and installations that keep the customer informed.
            </p>
            <div className="mt-8 rounded-lg border border-[#E8E3DD] bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-[#8B4F1F]">{currentReview.rating}★</span>
                <div className="flex gap-2">
                  <button type="button" aria-label="Previous review" onClick={() => move(-1)} className="rounded-full border border-[#D9D3CD] p-2.5 text-[#1F1916]">
                    <ChevronLeft size={16} />
                  </button>
                  <button type="button" aria-label="Next review" onClick={() => move(1)} className="rounded-full border border-[#D9D3CD] p-2.5 text-[#1F1916]">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
              <p className="mt-5 text-base leading-relaxed text-[#1F1916]">“{currentReview.text}”</p>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#5C5148]">
                {currentReview.name}
              </p>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#8B4F1F]">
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
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#1F1916] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white"
            >
              <MessageCircle size={15} /> Start on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
