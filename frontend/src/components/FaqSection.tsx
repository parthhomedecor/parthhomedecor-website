import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const faqs = [
  {
    question: "How long does wall-panel or false-ceiling installation take?",
    answer:
      "Many standard wall and ceiling makeovers take about 1–3 days after the site is measured, materials are selected and the surface is ready. Larger or more complex projects may take longer; we confirm the schedule in your quotation.",
  },
  {
    question: "Can PVC or WPC panels be installed on a damp or seeping wall (Seelan / Damp Walls)?",
    answer:
      "The source of seepage should be repaired and the wall allowed to dry before covering it. Panels do not fix an active leak, and trapping moisture behind a finish can cause problems. We can inspect the surface during a site visit and advise on a suitable next step.",
  },
  {
    question: "What warranty and durability should I expect?",
    answer:
      "Durability and warranty depend on the selected product, its manufacturer and the installation scope. We explain the applicable warranty and care terms in the written quotation or invoice before you confirm an order.",
  },
  {
    question: "Are the panels waterproof and termite-proof?",
    answer:
      "Some materials, including PVC, are water- and termite-resistant by nature, but product performance varies. Joints, installation and the condition of the underlying wall also matter, so we confirm product-specific claims rather than promising a blanket guarantee.",
  },
  {
    question: "Which areas do you serve, and do you take commercial or hospital projects?",
    answer:
      "We serve Etawah and nearby cities. Residential, commercial and institutional projects—including suitable hospital work—can be discussed after reviewing the location, scope and site requirements.",
  },
  {
    question: "How does the free site visit and measurement work?",
    answer:
      "Book a visit by phone or WhatsApp and share your location and requirement. Our team checks measurements and surface conditions, discusses material options, and prepares an estimate for your review.",
  },
  {
    question: "How are payments and project costs handled?",
    answer:
      "The written quotation records the selected materials, work scope, price and payment milestones before you proceed. Any advance and subsequent payments are explained clearly against the agreed project stages.",
  },
  {
    question: "How should I clean and maintain the installed panels?",
    answer:
      "For routine care, wipe the surface with a soft cloth and mild soap solution, then dry it. Avoid abrasive pads and harsh chemicals; follow any product-specific care instructions provided with your selection.",
  },
  {
    question: "How long do modular kitchens and wardrobes take?",
    answer:
      "Timelines depend on design approval, measurements, material and hardware availability, and site readiness. We share an expected schedule after finalizing the design and scope; modular work may take longer than a standard 1–3 day wall makeover.",
  },
  {
    question: "Do you offer wholesale or bulk rates for contractors?",
    answer:
      "Yes, contractors can request a project or quantity-based quote. Share the product types, approximate quantities and delivery location so we can confirm current bulk pricing and availability.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div id="faqs" className="bg-white py-12 md:py-16">
      <div className="container-luxury max-w-4xl">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8B4F1F]">FAQs</span>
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
