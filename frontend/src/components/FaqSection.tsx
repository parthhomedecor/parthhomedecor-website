import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How fast can wall panels or a false ceiling be installed?",
    answer: "Most standard wall panel and false-ceiling projects are completed in 2–3 days after measurements and material selection.",
  },
  {
    question: "Are PVC wall panels waterproof and termite-proof?",
    answer: "Yes. PVC panels are waterproof and termite-proof, making them practical for durable, easy-to-maintain wall and ceiling finishes.",
  },
  {
    question: "Can I get an estimate before the site visit?",
    answer: "Yes. Use the 4-step Cost Estimator to get an approximate budget range, then share it on WhatsApp for a detailed check.",
  },
  {
    question: "Do you provide free site visits?",
    answer: "Yes. Book a free site visit and the team will check dimensions, surface condition and the most practical finish options.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div id="faqs" className="bg-white py-24 md:py-32">
      <div className="container-luxury max-w-4xl">
        <div className="text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#8B4F1F]">FAQs</span>
          <h2 className="mt-4 font-display text-4xl text-[#1F1916] md:text-5xl">Straight answers before you begin.</h2>
        </div>
        <div className="mt-10 divide-y divide-[#E8E3DD] border-y border-[#E8E3DD]">
          {faqs.map((faq, index) => (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-5 py-5 text-left"
              >
                <span className="font-display text-lg text-[#1F1916]">{faq.question}</span>
                <ChevronDown size={18} className={`shrink-0 text-[#8B4F1F] transition ${openIndex === index ? "rotate-180" : ""}`} />
              </button>
              {openIndex === index && <p className="pb-5 text-sm leading-relaxed text-[#5C5148]">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
