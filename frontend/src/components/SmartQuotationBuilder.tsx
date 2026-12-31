import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Minus, Plus } from "lucide-react";
import samples from "virtual:design-samples";
import { PageShell } from "./PageShell";
import { useDocumentMetadata } from "../hooks/useDocumentMetadata";
import { trackEvent } from "../utils/analytics";

type TabId = "wall" | "kitchen" | "home";
type RangeId = "value" | "classic" | "grand";

const tabs: Array<{ id: TabId; label: string }> = [
  { id: "wall", label: "Wall & Ceiling" },
  { id: "kitchen", label: "Modular Kitchen" },
  { id: "home", label: "Wardrobe & Full Home" },
];

const stepLabels = ["Choose Space", "Set Size", "Select Range", "Get Quote"];

const wallSpaces = [
  { id: "Feature / TV Wall", type: "feature", detail: "One statement wall" },
  { id: "Full Room (4 Walls)", type: "room", detail: "A coordinated room finish" },
  { id: "False Ceiling", type: "ceiling", detail: "Ceiling panels and lighting" },
  { id: "Hall + Ceiling Combo", type: "combo", detail: "Walls and ceiling together" },
] as const;

const kitchenShapes = ["L-Shaped", "Straight", "U-Shaped", "Parallel"] as const;
const bhkScopes = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "Standalone Modular Wardrobe"] as const;
const wallAreaLabels = ["Living Room", "Master Bedroom", "TV Unit Wall", "Ceiling Area"] as const;
const homeAreaLabels = ["Living Room", "Kitchen", "Bedroom", "Wardrobe / Dressing", "False Ceiling"] as const;
const wallSizeOptions = ["8×10 ft", "10×10 ft", "12×10 ft", "14×12 ft"] as const;
const kitchenLengthOptions = ["6 ft", "8 ft", "10 ft", "12 ft"] as const;
const wardrobeHeightOptions = ["4 ft", "6 ft", "7 ft", "9 ft"] as const;

const ranges: Record<TabId, Array<{
  id: RangeId;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
}>> = {
  wall: [
    {
      id: "value",
      title: "Value Starter (₹)",
      subtitle: "Starting Range",
      description: "A neat, durable refresh for everyday spaces.",
      bullets: [
        '10" Heavy PVC Wall/Ceiling Panels',
        "Golden Tape / Trim Finish",
        "Fast 1–2 Day Installation",
      ],
    },
    {
      id: "classic",
      title: "Classic Mid-Range (₹₹)",
      subtitle: "Most Popular • Medium Range",
      description: "A layered feature wall with warm accent lighting.",
      bullets: [
        '6" WPC Louvers (17mm/23mm) + UV Marble Sheet',
        "Warm LED Profile Lighting",
        "Waterproof & Termite-Proof",
      ],
    },
    {
      id: "grand",
      title: "Grand Designer (₹₹₹)",
      subtitle: "High Range • Custom Showroom Finish",
      description: "A fully coordinated, made-for-your-home finish.",
      bullets: [
        "Charcoal / Fluted Panels + PU Stone / Glass Mosaic",
        "Designer False Ceiling + COB/Fancy Lights",
        "Complete Turnkey Finish",
      ],
    },
  ],
  kitchen: [
    {
      id: "value",
      title: "Value Starter (₹)",
      subtitle: "Starting Range",
      description: "Practical storage with a clean, easy-care finish.",
      bullets: [
        "HDHMR Cabinet Framework",
        "Matte / Gloss Laminate Finish",
        "Standard Hardware & Everyday Storage",
      ],
    },
    {
      id: "classic",
      title: "Classic Mid-Range (₹₹)",
      subtitle: "Most Popular • Medium Range",
      description: "A polished kitchen with smoother daily operation.",
      bullets: [
        "HDHMR + Acrylic / High-Gloss Finish",
        "Soft-Close Channels & Baskets",
        "Practical Corner and Drawer Planning",
      ],
    },
    {
      id: "grand",
      title: "Grand Designer (₹₹₹)",
      subtitle: "High Range • Custom Showroom Finish",
      description: "A complete custom kitchen, planned around your routine.",
      bullets: [
        "BWP / HDHMR with a Custom Finish",
        "Fluted Glass / PU Finish Options",
        "Tall Unit, Corner Storage & Profile Lights",
      ],
    },
  ],
  home: [
    {
      id: "value",
      title: "Value Starter (₹)",
      subtitle: "Starting Range",
      description: "Comfortable storage and coordinated essentials.",
      bullets: [
        "Functional Wardrobe & Room Storage",
        "Choice of Practical Panel Finishes",
        "Space-Smart Internal Shelving",
      ],
    },
    {
      id: "classic",
      title: "Classic Mid-Range (₹₹)",
      subtitle: "Most Popular • Medium Range",
      description: "A balanced finish with useful everyday upgrades.",
      bullets: [
        "Custom-Sized Wardrobe & Dressing Storage",
        "Soft-Close Hardware Options",
        "Coordinated Room and Ceiling Finishes",
      ],
    },
    {
      id: "grand",
      title: "Grand Designer (₹₹₹)",
      subtitle: "High Range • Custom Showroom Finish",
      description: "A tailored interior plan for a complete home.",
      bullets: [
        "Custom Wardrobe, Loft & Dressing Details",
        "Premium Finish and Hardware Options",
        "Coordinated Turnkey Room Upgrades",
      ],
    },
  ],
};

const howItWorks = [
  { title: "Map Your Space", text: "Choose the room, wall or kitchen layout.", icon: "plan" },
  { title: "Set the Size", text: "Adjust a standard size or request a measurement.", icon: "measure" },
  { title: "Choose Your Finish", text: "Compare three Parth Home Decor ranges.", icon: "finish" },
  { title: "Get a Clear Quote", text: "Share your brief directly with our team.", icon: "quote" },
] as const;

export function SmartQuotationBuilder() {
  useDocumentMetadata(
    "Instant Interior Estimate — Parth Home Decor",
    "Build a project brief for wall panels, ceilings, TV units, modular kitchens and full interiors in Etawah.",
  );

  const [activeTab, setActiveTab] = useState<TabId>("wall");
  const [step, setStep] = useState(0);
  const [wallSpace, setWallSpace] = useState<(typeof wallSpaces)[number]["id"]>("Feature / TV Wall");
  const [wallSize, setWallSize] = useState<(typeof wallSizeOptions)[number]>("10×10 ft");
  const [wallAreas, setWallAreas] = useState<Record<(typeof wallAreaLabels)[number], number>>({
    "Living Room": 1,
      "Master Bedroom": 1,
    "TV Unit Wall": 1,
      "Ceiling Area": 1,
  });
  const [kitchenShape, setKitchenShape] = useState<(typeof kitchenShapes)[number]>("L-Shaped");
  const [kitchenLength, setKitchenLength] = useState<(typeof kitchenLengthOptions)[number]>("8 ft");
  const [scope, setScope] = useState<(typeof bhkScopes)[number]>("2 BHK");
  const [wardrobeHeight, setWardrobeHeight] = useState<(typeof wardrobeHeightOptions)[number]>("7 ft");
  const [homeAreas, setHomeAreas] = useState<Record<(typeof homeAreaLabels)[number], number>>({
    "Living Room": 1,
    Kitchen: 1,
    Bedroom: 2,
    "Wardrobe / Dressing": 1,
    "False Ceiling": 1,
  });
  const [selectedRange, setSelectedRange] = useState<RangeId>("classic");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Etawah");

  const setTab = (tab: TabId) => {
    setActiveTab(tab);
    setStep(0);
  };

  const submitQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const selectedPackage = ranges[activeTab].find((range) => range.id === selectedRange);
    trackEvent("estimate_submit", {
      source_page: window.location.pathname,
      project_type: tabs.find((tab) => tab.id === activeTab)?.label ?? activeTab,
      selected_range: selectedPackage?.title ?? "Classic Mid-Range (₹₹)",
    });
    const areaLines =
      activeTab === "wall"
        ? wallAreaLabels.filter((label) => wallAreas[label] > 0).map((label) => `${label}: ${wallAreas[label]}`)
        : activeTab === "home"
          ? homeAreaLabels.filter((label) => homeAreas[label] > 0).map((label) => `${label}: ${homeAreas[label]}`)
          : [];
    const projectDetails =
      activeTab === "wall"
        ? [
            "Project: Wall & Ceiling Makeover",
            `Space / Surface: ${wallSpace}`,
            `Selected Standard Size: ${wallSize}`,
            `Areas: ${areaLines.join(", ") || "Please advise after site visit"}`,
          ]
        : activeTab === "kitchen"
          ? [
              "Project: Modular Kitchen",
              `Kitchen Shape: ${kitchenShape}`,
              `Kitchen Length: ${kitchenLength}`,
            ]
          : [
              "Project: Wardrobe & Full Home",
              `Scope: ${scope}`,
              `Wardrobe Height: ${wardrobeHeight}`,
              `Spaces: ${areaLines.join(", ") || "Please advise after site visit"}`,
            ];
    const message = [
      "Hi Parth Home Decor, please prepare a quotation for my project.",
      "",
      ...projectDetails,
      `Selected Range: ${selectedPackage?.title ?? "Classic Mid-Range (₹₹)"}`,
      `Range Finish: ${selectedPackage?.bullets.join("; ") ?? "To be discussed"}`,
      "",
      `Name: ${name.trim()}`,
      `Mobile: ${mobile}`,
      `Email: ${email.trim() || "Not provided"}`,
      `City / Area: ${city.trim() || "Etawah"}`,
    ].join("\n");
    window.open(
      `https://wa.me/917017237170?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const continueStep = () => setStep((current) => Math.min(current + 1, 3));
  const previousStep = () => setStep((current) => Math.max(current - 1, 0));
  const featuredImages = samples.slice(0, 3);

  return (
    <PageShell>
      <section className="bg-[#FAF4EC] px-4 py-8 sm:px-6 md:py-12">
        <div className="mx-auto max-w-6xl">
          <header className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B4F1F]">
              Parth Home Decor • Etawah
            </span>
            <h1 className="mt-3 font-sans text-3xl font-bold text-[#1F1916] md:text-5xl">
              Plan Your Interior Estimate
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5C5148] md:text-base">
              Shape a clear project brief, compare finish ranges and get the next steps from our showroom team.
            </p>
          </header>

          <div className="mt-7 rounded-2xl border border-[#E8DDD0] bg-white shadow-xl md:mt-9">
            <div className="grid grid-cols-3 border-b border-[#E8DDD0] bg-white p-2 sm:p-3" role="tablist" aria-label="Choose your project type">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  id={`estimate-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls="estimate-panel"
                  onClick={() => setTab(tab.id)}
                  className={`min-h-12 rounded-xl px-2 py-3 text-center text-xs font-bold leading-tight transition sm:px-4 sm:text-sm ${
                    activeTab === tab.id
                      ? "bg-[#1F1916] text-white shadow-md"
                      : "text-[#5C5148] hover:bg-[#FAF4EC] hover:text-[#8B4F1F]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="px-4 pb-4 pt-5 sm:px-7 sm:pb-6 md:px-10 md:pt-7" id="estimate-panel" role="tabpanel" aria-labelledby={`estimate-tab-${activeTab}`}>
              <ol className="grid grid-cols-4 gap-2" aria-label={`Step ${step + 1} of 4`}>
                {stepLabels.map((label, index) => (
                  <li key={label} className="relative min-w-0 text-center">
                    {index < stepLabels.length - 1 && (
                      <span className={`absolute left-1/2 top-4 h-0.5 w-full ${index < step ? "bg-[#C48B3B]" : "bg-[#E8DDD0]"}`} />
                    )}
                    <span className={`relative mx-auto flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${
                      index <= step
                        ? "border-[#8B4F1F] bg-[#8B4F1F] text-white"
                        : "border-[#E8DDD0] bg-white text-[#6E6259]"
                    }`}>
                      {index < step ? <Check size={15} /> : index + 1}
                    </span>
                    <span className={`mt-2 block truncate text-[10px] font-semibold sm:text-xs ${index === step ? "text-[#8B4F1F]" : "text-[#6E6259]"}`}>
                      {label}
                    </span>
                  </li>
                ))}
              </ol>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${step}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="min-h-[330px] py-6 sm:py-8"
                >
                  {step === 0 && activeTab === "wall" && (
                    <fieldset>
                      <legend className="font-sans text-xl font-bold text-[#1F1916] sm:text-2xl">
                        Choose a space or surface
                      </legend>
                      <p className="mt-2 text-sm text-[#5C5148]">Start with the area you want to transform.</p>
                      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {wallSpaces.map((space) => (
                          <button
                            key={space.id}
                            type="button"
                            aria-pressed={wallSpace === space.id}
                            onClick={() => setWallSpace(space.id)}
                            className={`rounded-xl border p-3 text-left transition sm:p-4 ${
                              wallSpace === space.id
                                ? "border-[#8B4F1F] bg-[#FAF4EC] shadow-sm ring-1 ring-[#8B4F1F]"
                                : "border-[#E8DDD0] bg-white hover:border-[#C48B3B]"
                            }`}
                          >
                            <WallSpaceIllustration type={space.type} />
                            <span className="mt-3 block text-sm font-bold text-[#1F1916]">{space.id}</span>
                            <span className="mt-1 block text-xs text-[#6E6259]">{space.detail}</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 0 && activeTab === "kitchen" && (
                    <fieldset>
                      <legend className="font-sans text-xl font-bold text-[#1F1916] sm:text-2xl">
                        Select your kitchen shape
                      </legend>
                      <p className="mt-2 text-sm text-[#5C5148]">Choose the closest top-down layout. We can refine it at measurement.</p>
                      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {kitchenShapes.map((shape) => (
                          <button
                            key={shape}
                            type="button"
                            aria-pressed={kitchenShape === shape}
                            onClick={() => setKitchenShape(shape)}
                            className={`rounded-xl border p-3 text-left transition sm:p-4 ${
                              kitchenShape === shape
                                ? "border-[#8B4F1F] bg-[#FAF4EC] shadow-sm ring-1 ring-[#8B4F1F]"
                                : "border-[#E8DDD0] bg-white hover:border-[#C48B3B]"
                            }`}
                          >
                            <KitchenPlan shape={shape} />
                            <span className="mt-3 flex items-center justify-between text-sm font-bold text-[#1F1916]">
                              {shape}
                              {kitchenShape === shape && <Check size={16} className="text-[#8B4F1F]" />}
                            </span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 0 && activeTab === "home" && (
                    <fieldset>
                      <legend className="font-sans text-xl font-bold text-[#1F1916] sm:text-2xl">
                        Choose your home scope
                      </legend>
                      <p className="mt-2 text-sm text-[#5C5148]">Pick a home size or start with one custom wardrobe.</p>
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                        {bhkScopes.map((option) => (
                          <SelectCard
                            key={option}
                            label={option}
                            selected={scope === option}
                            onClick={() => setScope(option)}
                            icon={<HomeScopeIllustration />}
                          />
                        ))}
                      </div>
                      <div className="mt-6 rounded-xl border border-[#E8DDD0] bg-[#FAF4EC] p-4">
                        <h3 className="text-sm font-bold text-[#1F1916]">Wardrobe height</h3>
                        <p className="mt-1 text-xs text-[#6E6259]">Default 7 ft showroom height pre-selected.</p>
                        <ChoicePills
                          options={wardrobeHeightOptions}
                          value={wardrobeHeight}
                          onChange={setWardrobeHeight}
                        />
                      </div>
                    </fieldset>
                  )}

                  {step === 1 && activeTab === "wall" && (
                    <section aria-labelledby="wall-size-title">
                      <h2 id="wall-size-title" className="font-sans text-xl font-bold text-[#1F1916] sm:text-2xl">
                        Set your areas and size
                      </h2>
                      <p className="mt-2 text-sm text-[#5C5148]">Default showroom standard size (10×10 ft) pre-selected — tap any size to adjust.</p>
                      <div className="mt-5 rounded-xl border border-[#E8DDD0] bg-[#FAF4EC] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-sm font-bold text-[#1F1916]">Quick size</span>
                          <ChoicePills options={wallSizeOptions} value={wallSize} onChange={setWallSize} />
                        </div>
                      </div>
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {wallAreaLabels.map((label) => (
                          <QuantityRow
                            key={label}
                            label={label}
                            value={wallAreas[label]}
                            onChange={(value) => setWallAreas((current) => ({ ...current, [label]: value }))}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {step === 1 && activeTab === "kitchen" && (
                    <section aria-labelledby="kitchen-size-title">
                      <h2 id="kitchen-size-title" className="font-sans text-xl font-bold text-[#1F1916] sm:text-2xl">
                        Set your kitchen wall length
                      </h2>
                      <p className="mt-2 text-sm text-[#5C5148]">Default standard kitchen length pre-selected — change anytime.</p>
                      <div className="mt-6 rounded-2xl border border-[#E8DDD0] bg-[#FAF4EC] p-5 sm:p-7">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <span className="block text-sm font-bold text-[#1F1916]">Approximate run</span>
                            <span className="mt-1 block text-xs text-[#6E6259]">Current layout: {kitchenShape}</span>
                          </div>
                          <span className="rounded-xl bg-white px-4 py-3 text-lg font-bold text-[#8B4F1F] shadow-sm">{kitchenLength}</span>
                        </div>
                        <ChoicePills
                          options={kitchenLengthOptions}
                          value={kitchenLength}
                          onChange={setKitchenLength}
                        />
                      </div>
                    </section>
                  )}

                  {step === 1 && activeTab === "home" && (
                    <section aria-labelledby="home-size-title">
                      <h2 id="home-size-title" className="font-sans text-xl font-bold text-[#1F1916] sm:text-2xl">
                        Choose spaces to cover
                      </h2>
                      <p className="mt-2 text-sm text-[#5C5148]">Set the number of areas to include in your {scope} brief.</p>
                      <div className="mt-5 grid gap-2 sm:grid-cols-2">
                        {homeAreaLabels.map((label) => (
                          <QuantityRow
                            key={label}
                            label={label}
                            value={homeAreas[label]}
                            onChange={(value) => setHomeAreas((current) => ({ ...current, [label]: value }))}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {step === 2 && (
                    <section aria-labelledby="range-title">
                      <div className="text-center">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B4F1F]">Parth Home Decor finish ranges</span>
                        <h2 id="range-title" className="mt-2 font-sans text-xl font-bold text-[#1F1916] sm:text-2xl">
                          Choose the finish that feels right
                        </h2>
                        <p className="mt-2 text-sm text-[#5C5148]">Your final quotation is confirmed after measurements and material selection.</p>
                      </div>
                      <div className="mt-5 grid gap-4 lg:grid-cols-3">
                        {ranges[activeTab].map((range, index) => (
                          <RangeCard
                            key={range.id}
                            range={range}
                            image={featuredImages[index]?.src}
                            selected={selectedRange === range.id}
                            onSelect={() => setSelectedRange(range.id)}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {step === 3 && (
                    <form id="estimate-quote-form" onSubmit={submitQuote} data-analytics-whatsapp>
                      <div className="mx-auto max-w-2xl">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B4F1F]">Final step • WhatsApp quote</span>
                        <h2 className="mt-2 font-sans text-xl font-bold text-[#1F1916] sm:text-2xl">Where should our team send your estimate?</h2>
                        <p className="mt-2 text-sm text-[#5C5148]">Your selected space, dimensions and finish range will be included in the WhatsApp brief.</p>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                          <FormField label="Full Name" required>
                            <input
                              required
                              autoComplete="name"
                              value={name}
                              onChange={(event) => setName(event.target.value)}
                              className={inputClass}
                            />
                          </FormField>
                          <FormField label="10-digit Mobile Number" required>
                            <input
                              required
                              type="tel"
                              inputMode="numeric"
                              autoComplete="tel-national"
                              pattern="[0-9]{10}"
                              minLength={10}
                              maxLength={10}
                              value={mobile}
                              onChange={(event) => setMobile(event.target.value.replace(/\D/g, "").slice(0, 10))}
                              className={inputClass}
                            />
                          </FormField>
                          <FormField label="Email" optional>
                            <input
                              type="email"
                              autoComplete="email"
                              value={email}
                              onChange={(event) => setEmail(event.target.value)}
                              className={inputClass}
                            />
                          </FormField>
                          <FormField label="City / Area">
                            <input
                              autoComplete="address-level2"
                              value={city}
                              onChange={(event) => setCity(event.target.value)}
                              className={inputClass}
                            />
                          </FormField>
                        </div>
                        <p className="mt-4 text-xs text-[#6E6259]">Your brief will open in WhatsApp to +91 7017237170.</p>
                      </div>
                    </form>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="fixed inset-x-0 bottom-[41px] z-[75] border-t border-[#E8DDD0] bg-white/95 px-4 py-3 shadow-[0_-6px_18px_rgba(31,25,22,.08)] backdrop-blur-md md:sticky md:inset-x-auto md:bottom-0 md:z-20 md:-mx-10 md:px-10">
                <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={previousStep}
                    disabled={step === 0}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#E8DDD0] px-4 py-3 text-xs font-bold tracking-wide text-[#5C5148] transition hover:border-[#8B4F1F] hover:text-[#8B4F1F] disabled:invisible sm:px-5 sm:text-sm"
                  >
                    <ArrowLeft size={16} /> BACK
                  </button>
                  <span className="text-xs font-semibold text-[#6E6259]">Step {step + 1} of 4</span>
                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={continueStep}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#8B4F1F] px-5 py-3 text-xs font-bold tracking-wide text-white transition hover:bg-[#6E3D16] sm:px-6 sm:text-sm"
                    >
                      NEXT <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="estimate-quote-form"
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1F1916] px-4 py-3 text-xs font-bold tracking-wide text-white transition hover:bg-[#5C4033] sm:px-6 sm:text-sm"
                    >
                      GET WHATSAPP QUOTE <ArrowRight size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <section className="mt-10 md:mt-14" aria-labelledby="estimate-steps-title">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B4F1F]">A simple showroom process</span>
              <h2 id="estimate-steps-title" className="mt-2 font-sans text-2xl font-bold text-[#1F1916] sm:text-3xl">
                How Your Estimate Works
              </h2>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {howItWorks.map((item, index) => (
                <article key={item.title} className="rounded-2xl border border-[#E8DDD0] bg-white p-4 shadow-sm sm:p-5">
                  <EstimateIcon kind={item.icon} />
                  <span className="mt-3 block text-[10px] font-bold uppercase tracking-[0.15em] text-[#C48B3B]">Step 0{index + 1}</span>
                  <h3 className="mt-1 text-sm font-bold text-[#1F1916] sm:text-base">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E6259] sm:text-sm">{item.text}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </PageShell>
  );
}

const inputClass =
  "mt-2 w-full rounded-xl border border-[#E8DDD0] bg-white px-4 py-3 text-sm font-normal text-[#1F1916] outline-none transition placeholder:text-[#8C8178] focus:border-[#8B4F1F] focus:ring-2 focus:ring-[#8B4F1F]/20";

function FormField({
  label,
  required = false,
  optional = false,
  children,
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="text-sm font-semibold text-[#1F1916]">
      {label}
      {required && <span className="ml-1 text-[#8B4F1F]">*</span>}
      {optional && <span className="ml-1 text-xs font-normal text-[#6E6259]">(optional)</span>}
      {children}
    </label>
  );
}

function SelectCard({
  label,
  selected,
  onClick,
  icon,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  icon: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-28 flex-col items-start justify-between rounded-xl border p-3 text-left transition ${
        selected
          ? "border-[#8B4F1F] bg-[#FAF4EC] text-[#8B4F1F] ring-1 ring-[#8B4F1F]"
          : "border-[#E8DDD0] bg-white text-[#5C5148] hover:border-[#C48B3B]"
      }`}
    >
      {icon}
      <span className="mt-3 flex w-full items-center justify-between gap-1 text-sm font-bold text-[#1F1916]">
        {label}
        {selected && <Check size={15} className="shrink-0 text-[#8B4F1F]" />}
      </span>
    </button>
  );
}

function WallSpaceIllustration({ type }: { type: string }) {
  return (
    <svg viewBox="0 0 160 86" role="img" aria-label={`${type} layout illustration`} className="h-20 w-full rounded-lg bg-[#FAF4EC]">
      <rect x="14" y="10" width="132" height="66" rx="5" fill="#FFFFFF" stroke="#C48B3B" strokeWidth="2" />
      {type === "feature" && (
        <>
          <rect x="28" y="20" width="104" height="45" rx="2" fill="#E8DDD0" stroke="#8B4F1F" strokeWidth="2" />
          <path d="M40 20v45M50 20v45M110 20v45M120 20v45" stroke="#8B4F1F" strokeWidth="2" />
          <rect x="61" y="31" width="39" height="23" rx="2" fill="#FFFFFF" stroke="#C48B3B" strokeWidth="2" />
        </>
      )}
      {type === "room" && (
        <>
          <path d="M32 60V27h96v33M32 60h96" fill="none" stroke="#8B4F1F" strokeWidth="3" />
          <rect x="43" y="35" width="28" height="19" rx="2" fill="#E8DDD0" />
          <rect x="78" y="35" width="38" height="19" rx="2" fill="#F5D08A" />
          <path d="M47 27v-6m19 6v-6m20 6v-6m19 6v-6" stroke="#C48B3B" strokeWidth="2" />
        </>
      )}
      {type === "ceiling" && (
        <>
          <path d="M31 25h98v34H31z" fill="#FAF4EC" stroke="#8B4F1F" strokeWidth="3" />
          <path d="M40 33h80v18H40z" fill="none" stroke="#C48B3B" strokeWidth="2" />
          <circle cx="49" cy="42" r="3" fill="#8B4F1F" />
          <circle cx="80" cy="42" r="3" fill="#8B4F1F" />
          <circle cx="111" cy="42" r="3" fill="#8B4F1F" />
        </>
      )}
      {type === "combo" && (
        <>
          <path d="M29 23h102v13H29z" fill="#F5D08A" stroke="#8B4F1F" strokeWidth="2" />
          <path d="M35 63V42h90v21M35 63h90" fill="none" stroke="#8B4F1F" strokeWidth="3" />
          <path d="M43 47h25v12H43zm49 0h25v12H92z" fill="#E8DDD0" />
        </>
      )}
    </svg>
  );
}

function KitchenPlan({ shape }: { shape: (typeof kitchenShapes)[number] }) {
  const counters: Record<(typeof kitchenShapes)[number], Array<{ x: number; y: number; w: number; h: number }>> = {
    "L-Shaped": [{ x: 23, y: 18, w: 35, h: 87 }, { x: 23, y: 70, w: 135, h: 35 }],
    Straight: [{ x: 25, y: 25, w: 132, h: 35 }],
    "U-Shaped": [
      { x: 22, y: 18, w: 34, h: 90 },
      { x: 22, y: 18, w: 136, h: 32 },
      { x: 124, y: 18, w: 34, h: 90 },
    ],
    Parallel: [{ x: 24, y: 18, w: 134, h: 32 }, { x: 24, y: 78, w: 134, h: 32 }],
  };
  return (
    <svg viewBox="0 0 180 128" role="img" aria-label={`${shape} top-down kitchen floor plan with counter, sink, hob and fridge`} className="h-28 w-full rounded-lg bg-[#FAF4EC] sm:h-32">
      <rect x="9" y="8" width="162" height="112" rx="7" fill="#FFFFFF" stroke="#E8DDD0" strokeWidth="2" />
      {counters[shape].map((counter, index) => (
        <rect key={`${counter.x}-${counter.y}-${index}`} x={counter.x} y={counter.y} width={counter.w} height={counter.h} rx="4" fill="#E8DDD0" stroke="#8B4F1F" strokeWidth="2" />
      ))}
      <rect x="64" y="76" width="30" height="23" rx="3" fill="#FFFFFF" stroke="#8B4F1F" strokeWidth="2" />
      <path d="M69 81h20v13H69z" fill="none" stroke="#C48B3B" strokeWidth="1.5" />
      <text x="79" y="108" textAnchor="middle" fontSize="7" fill="#5C4033">SINK</text>
      <circle cx="119" cy="87" r="8" fill="#FAF4EC" stroke="#8B4F1F" strokeWidth="2" />
      <circle cx="119" cy="87" r="3" fill="none" stroke="#C48B3B" strokeWidth="1.5" />
      <text x="119" y="108" textAnchor="middle" fontSize="7" fill="#5C4033">HOB</text>
      <rect x="134" y="54" width="25" height="18" rx="2" fill="#FFFFFF" stroke="#C48B3B" strokeWidth="2" />
      <text x="146.5" y="66" textAnchor="middle" fontSize="6" fill="#5C4033">FRIDGE</text>
    </svg>
  );
}

function HomeScopeIllustration() {
  return (
    <svg viewBox="0 0 54 40" aria-hidden="true" className="h-10 w-14">
      <path d="M5 18 27 4l22 14v18H5z" fill="#FFFFFF" stroke="#8B4F1F" strokeWidth="2" strokeLinejoin="round" />
      <path d="M21 36V23h12v13M13 21h5m18 0h5" fill="none" stroke="#C48B3B" strokeWidth="2" />
    </svg>
  );
}

function ChoicePills<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (option: T) => void;
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={`rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
            value === option
              ? "border-[#8B4F1F] bg-[#8B4F1F] text-white"
              : "border-[#E8DDD0] bg-white text-[#5C5148] hover:border-[#C48B3B]"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function QuantityRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E8DDD0] bg-white px-4 py-3">
      <span className="min-w-0 text-sm font-semibold text-[#1F1916]">{label}</span>
      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(0, value - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8DDD0] text-[#8B4F1F] hover:bg-[#FAF4EC]"
        >
          <Minus size={15} />
        </button>
        <span className="w-4 text-center text-sm font-bold text-[#1F1916]">{value}</span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(value + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8DDD0] text-[#8B4F1F] hover:bg-[#FAF4EC]"
        >
          <Plus size={15} />
        </button>
      </div>
    </div>
  );
}

function RangeCard({
  range,
  image,
  selected,
  onSelect,
}: {
  range: (typeof ranges)[TabId][number];
  image?: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`flex h-full flex-col overflow-hidden rounded-2xl border text-left transition ${
        selected
          ? "border-[#8B4F1F] bg-[#FAF4EC] shadow-lg ring-2 ring-[#8B4F1F]"
          : "border-[#E8DDD0] bg-white shadow-sm hover:border-[#C48B3B] hover:shadow-md"
      }`}
    >
      {image ? (
        <img src={image} alt={`${range.title} local Parth Home Decor sample`} loading="lazy" decoding="async" className="h-36 w-full object-cover sm:h-40" />
      ) : (
        <div className="flex h-36 items-center justify-center bg-[#FAF4EC] text-sm font-semibold text-[#8B4F1F]">Parth Home Decor Finish</div>
      )}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8B4F1F] sm:text-xs">{range.subtitle}</span>
        <span className="mt-1 text-base font-bold leading-tight text-[#1F1916] sm:text-lg">{range.title}</span>
        <span className="mt-2 text-xs leading-relaxed text-[#6E6259]">{range.description}</span>
        <ul className="mt-4 space-y-2">
          {range.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2 text-xs leading-relaxed text-[#5C5148] sm:text-sm">
              <Check size={15} className="mt-0.5 shrink-0 text-[#C48B3B]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <span className={`mt-4 inline-flex items-center gap-2 text-xs font-bold ${selected ? "text-[#8B4F1F]" : "text-[#6E6259]"}`}>
          <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${selected ? "border-[#8B4F1F] bg-[#8B4F1F] text-white" : "border-[#C9BBAA]"}`}>
            {selected && <Check size={13} />}
          </span>
          {selected ? "Selected range" : "Choose this range"}
        </span>
      </div>
    </button>
  );
}

function EstimateIcon({ kind }: { kind: (typeof howItWorks)[number]["icon"] }) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label={`${kind} line illustration`} className="h-11 w-11">
      <circle cx="24" cy="24" r="21" fill="#FAF4EC" stroke="#E8DDD0" strokeWidth="1.5" />
      {kind === "plan" && (
        <>
          <path d="M13 15h22v19H13zM13 23h10v11M23 15v8h12" fill="none" stroke="#8B4F1F" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="29" cy="19" r="2" fill="#C48B3B" />
        </>
      )}
      {kind === "measure" && (
        <>
          <path d="M14 32 31 15l4 4-17 17zM18 28l3 3m1-7 3 3m1-7 3 3" fill="none" stroke="#8B4F1F" strokeWidth="2" strokeLinejoin="round" />
          <path d="M13 15h8M13 15v8" stroke="#C48B3B" strokeWidth="2" />
        </>
      )}
      {kind === "finish" && (
        <>
          <rect x="13" y="13" width="22" height="22" rx="3" fill="none" stroke="#8B4F1F" strokeWidth="2" />
          <path d="M18 19h12M18 24h12M18 29h7" stroke="#C48B3B" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {kind === "quote" && (
        <>
          <path d="M13 15h22v16H24l-7 5v-5h-4z" fill="none" stroke="#8B4F1F" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 21h12M18 26h8" stroke="#C48B3B" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
