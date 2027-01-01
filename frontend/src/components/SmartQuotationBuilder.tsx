import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChefHat,
  Clock3,
  DoorOpen,
  House,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  PanelsTopLeft,
  Plus,
  Phone,
  Ruler,
  Star,
  Tag,
  Tv,
  UserRound,
} from "lucide-react";
import samples from "virtual:design-samples";
import { PageShell } from "./PageShell";
import { useDocumentMetadata } from "../hooks/useDocumentMetadata";
import { trackEvent } from "../utils/analytics";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { AmbientAccents } from "./AmbientAccents";

type TabId = "wall" | "kitchen" | "home";
type RangeId = "value" | "classic" | "grand";

const tabs: Array<{ id: TabId; label: string }> = [
  { id: "wall", label: "Wall & Ceiling" },
  { id: "kitchen", label: "Modular Kitchen" },
  { id: "home", label: "Wardrobe & Full Home" },
];
const tabIcons = {
  wall: PanelsTopLeft,
  kitchen: ChefHat,
  home: House,
} satisfies Record<TabId, typeof PanelsTopLeft>;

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
      subtitle: "STARTER TIER",
      description: "A neat, durable refresh for everyday spaces.",
      bullets: [
        "Basic PVC Wall Panels",
        "Super Heavy PVC Panels",
        "Basic PVC False Ceiling",
        "100% Waterproof Surface",
        "Fast 1–2 Day Fit",
      ],
    },
    {
      id: "classic",
      title: "Classic Mid-Range (₹₹)",
      subtitle: "★ MOST POPULAR",
      description: "A considered feature wall with a refined designer finish.",
      bullets: [
        "Fluted Panels & Designer Ceiling Finish",
        "Termite-Proof & Durable",
        "Seamless Showroom Execution",
      ],
    },
    {
      id: "grand",
      title: "Grand Designer (₹₹₹)",
      subtitle: "SIGNATURE LUXURY",
      description: "A fully coordinated, made-for-your-home finish.",
      bullets: [
        "WPC Louvers (17 / 23 / 24 mm)",
        "UV Marble Sheet / Architectural Ceiling",
        "Complete High-End Turnkey Finish",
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
    "Living Room": 0,
    "Master Bedroom": 0,
    "TV Unit Wall": 1,
    "Ceiling Area": 0,
  });
  const [sizeMode, setSizeMode] = useState<"quick" | "custom">("quick");
  const [customLength, setCustomLength] = useState(10);
  const [customWidth, setCustomWidth] = useState(10);
  const [wallHeight, setWallHeight] = useState(10);
  const [wallCount, setWallCount] = useState<1 | 2 | 3 | 4>(1);
  const [doorCutouts, setDoorCutouts] = useState(0);
  const [windowCutouts, setWindowCutouts] = useState(0);
  const [addons, setAddons] = useState({ lights: false, tv: false });

  useEffect(() => {
    if (step !== 3 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:67;pointer-events:none";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
    const particles = Array.from({ length: 24 }, () => ({
      x: window.innerWidth / 2 + (Math.random() - 0.5) * 180,
      y: window.innerHeight * 0.55 + (Math.random() - 0.5) * 100,
      vx: (Math.random() - 0.5) * 2,
      vy: -0.5 - Math.random() * 1.5,
      r: 1 + Math.random() * 2,
    }));
    let frame = 0;
    const started = performance.now();
    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        ctx.beginPath();
        ctx.fillStyle = "#C48B3B";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (now - started < 2000) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    const timeout = window.setTimeout(() => canvas.remove(), 2100);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      canvas.remove();
    };
  }, [step]);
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

  const selectWallSpace = (space: (typeof wallSpaces)[number]["id"]) => {
    setWallSpace(space);
    setWallAreas({
      "Living Room": space === "Full Room (4 Walls)" || space === "Hall + Ceiling Combo" ? 1 : 0,
      "Master Bedroom": 0,
      "TV Unit Wall": space === "Feature / TV Wall" ? 1 : 0,
      "Ceiling Area": space === "False Ceiling" || space === "Hall + Ceiling Combo" ? 1 : 0,
    });
    setWallCount(space === "Full Room (4 Walls)" ? 4 : space === "Hall + Ceiling Combo" ? 2 : 1);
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
            `Size Mode: ${sizeMode === "custom" ? "Custom Size" : "Quick Size"}`,
            `Dimensions: ${length} ft Length × ${width} ft Width × ${wallHeight} ft Height`,
            `Wall Count: ${wallCount === 4 ? "All 4 Walls" : wallCount}`,
            `Door / Gate Cutouts: ${doorCutouts} (approx. ${doorCutouts * 21} sq.ft)`,
            `Window Cutouts: ${windowCutouts} (approx. ${windowCutouts * 16} sq.ft)`,
            `Approximate Net Area: ~${netArea} sq.ft after cutouts`,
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
      `Optional Add-ons: ${[
        addons.lights ? "LED / Profile / COB / Fancy Lights (Priced Separately)" : null,
        addons.tv ? "TV Unit / Custom Framing (Priced Separately)" : null,
      ].filter(Boolean).join("; ") || "None"}`,
      "",
      `Name: ${name.trim()}`,
      `Mobile: ${mobile}`,
      `Email: ${email.trim() || "Not provided"}`,
      `City / Area: ${city.trim() || "Etawah"}`,
    ].join("\n");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const continueStep = () => setStep((current) => Math.min(current + 1, 3));
  const previousStep = () => setStep((current) => Math.max(current - 1, 0));
  const featuredImages = samples.slice(0, 3);
  const quickSize = wallSize.match(/(\d+)×(\d+)/);
  const length = sizeMode === "custom" ? customLength : Number(quickSize?.[1] ?? 10);
  const width = sizeMode === "custom" ? customWidth : Number(quickSize?.[2] ?? 10);
  const grossArea = Math.round(wallHeight * length * wallCount);
  const netArea = Math.max(0, grossArea - doorCutouts * 21 - windowCutouts * 16);

  return (
    <PageShell>
      <section className="relative isolate overflow-hidden bg-[#FAF4EC] px-4 py-8 sm:px-6 md:py-12">
        <AmbientAccents />
        <div className="relative z-10 mx-auto max-w-6xl">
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
              {tabs.map((tab) => {
                const Icon = tabIcons[tab.id];
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`estimate-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="estimate-panel"
                    onClick={() => setTab(tab.id)}
                    className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-2 py-3 text-center text-xs font-bold leading-tight transition sm:px-4 sm:text-sm ${
                      selected
                        ? "border-[#C48B3B] bg-[#14110F] text-[#C48B3B] shadow-md"
                        : "border-transparent text-[#5C5148] hover:border-[#C48B3B]/40 hover:bg-[#FAF4EC] hover:text-[#14110F]"
                    }`}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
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
                    <span className={`mt-2 block truncate text-xs font-semibold sm:text-xs ${index === step ? "text-[#8B4F1F]" : "text-[#6E6259]"}`}>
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
                            onClick={() => selectWallSpace(space.id)}
                            className={`relative rounded-2xl bg-white p-3 text-left transition-all sm:p-4 ${
                              wallSpace === space.id
                                ? "border-2 border-[#C48B3B] shadow-[0_14px_34px_-10px_rgba(196,139,59,0.35)]"
                                : "border border-[#8B4F1F]/15 shadow-sm hover:-translate-y-1 hover:shadow-xl"
                            }`}
                          >
                            <span className="flex h-6 w-full justify-end">
                              {wallSpace === space.id && <SelectedPill />}
                            </span>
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
                            className={`relative rounded-2xl bg-white p-3 text-left transition-all sm:p-4 ${
                              kitchenShape === shape
                                ? "border-2 border-[#C48B3B] shadow-[0_14px_34px_-10px_rgba(196,139,59,0.35)]"
                                : "border border-[#8B4F1F]/15 shadow-sm hover:-translate-y-1 hover:shadow-xl"
                            }`}
                          >
                            <span className="flex h-6 w-full justify-end">
                              {kitchenShape === shape && <SelectedPill />}
                            </span>
                            <KitchenPlan shape={shape} />
                            <span className="mt-3 block text-sm font-bold text-[#1F1916]">{shape}</span>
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
                            icon={<HomeScopeIllustration scope={option} />}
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
                      <p className="mt-2 text-sm text-[#5C5148]">Choose a quick size or enter exact custom dimensions.</p>
                      <div className="mt-5 grid gap-5 lg:grid-cols-12">
                        <div className="rounded-2xl border border-[#8B4F1F]/15 bg-white p-4 shadow-sm sm:p-5 lg:col-span-7">
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              aria-pressed={sizeMode === "quick"}
                              onClick={() => setSizeMode("quick")}
                              className={`rounded-full px-4 py-2 text-xs font-bold ${sizeMode === "quick" ? "bg-[#14110F] text-[#C48B3B]" : "border border-[#8B4F1F]/20 bg-white text-[#5C5148]"}`}
                            >
                              Quick Size
                            </button>
                            <button
                              type="button"
                              aria-pressed={sizeMode === "custom"}
                              onClick={() => setSizeMode("custom")}
                              className={`rounded-full px-4 py-2 text-xs font-bold ${sizeMode === "custom" ? "bg-[#14110F] text-[#C48B3B]" : "border border-[#8B4F1F]/20 bg-white text-[#5C5148]"}`}
                            >
                              Custom Size (L×W×H)
                            </button>
                          </div>
                          {sizeMode === "quick" ? (
                            <ChoicePills options={wallSizeOptions} value={wallSize} onChange={setWallSize} />
                          ) : (
                            <div className="mt-4 grid grid-cols-3 gap-3">
                              {[
                                { label: "Length (ft)", value: customLength, setValue: setCustomLength },
                                { label: "Width (ft)", value: customWidth, setValue: setCustomWidth },
                                { label: "Wall Height (ft)", value: wallHeight, setValue: setWallHeight },
                              ].map(({ label, value, setValue }) => (
                                <label key={label} className="text-xs font-bold text-[#5C5148]">
                                  {label}
                                  <input
                                    type="number"
                                    min="1"
                                    value={value}
                                    onChange={(event) => setValue(Math.max(1, Number(event.target.value)))}
                                    className="mt-2 w-full rounded-lg border border-[#E8DDD0] bg-white px-3 py-2 text-sm"
                                  />
                                </label>
                              ))}
                            </div>
                          )}
                          <div className="mt-5 rounded-xl border border-[#8B4F1F]/10 bg-[#FAF4EF] p-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <span className="text-sm font-bold text-[#1F1916]">Wall Count</span>
                              <div className="flex flex-wrap gap-2">
                                {([1, 2, 3, 4] as const).map((count) => (
                                  <button
                                    key={count}
                                    type="button"
                                    aria-pressed={wallCount === count}
                                    onClick={() => setWallCount(count)}
                                    className={`rounded-full px-3 py-2 text-xs font-bold ${wallCount === count ? "bg-[#14110F] text-[#C48B3B]" : "border border-[#8B4F1F]/20 bg-white text-[#5C5148]"}`}
                                  >
                                    {count === 4 ? "All 4 Walls" : count}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <QuantityRow label="Door / Gate Cutouts" value={doorCutouts} onChange={setDoorCutouts} />
                            <QuantityRow label="Window Cutouts" value={windowCutouts} onChange={setWindowCutouts} />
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
                        </div>
                        <LiveBlueprint
                          width={length}
                          height={wallHeight}
                          wallCount={wallCount}
                          doorCutouts={doorCutouts}
                          windowCutouts={windowCutouts}
                          grossArea={grossArea}
                          netArea={netArea}
                        />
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
                      <div className="mt-6 rounded-2xl border border-[#8B4F1F]/15 bg-white p-4 shadow-sm sm:p-5">
                        <div>
                          <h3 className="text-sm font-bold text-[#1F1916]">Optional Add-ons</h3>
                          <p className="mt-1 text-xs text-[#8B4F1F]">Priced separately and included in your brief.</p>
                        </div>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#8B4F1F]/15 bg-[#FAF4EF] p-3 text-sm text-[#5C5148]">
                            <input
                              type="checkbox"
                              checked={addons.lights}
                              onChange={(event) => setAddons((current) => ({ ...current, lights: event.target.checked }))}
                              className="accent-[#8B4F1F]"
                            />
                            <Lightbulb size={18} className="shrink-0 text-[#C48B3B]" />
                            <span>LED / Profile / COB / Fancy Lights</span>
                          </label>
                          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#8B4F1F]/15 bg-[#FAF4EF] p-3 text-sm text-[#5C5148]">
                            <input
                              type="checkbox"
                              checked={addons.tv}
                              onChange={(event) => setAddons((current) => ({ ...current, tv: event.target.checked }))}
                              className="accent-[#8B4F1F]"
                            />
                            <Tv size={18} className="shrink-0 text-[#C48B3B]" />
                            <span>Custom TV Unit / Framing</span>
                          </label>
                        </div>
                        <p className="mt-4 text-xs font-semibold leading-relaxed text-[#8B4F1F]">
                          Panels, lighting, framing, and transport are quoted separately based on actual site measurement. Get your exact itemised quotation on WhatsApp.
                        </p>
                      </div>
                    </section>
                  )}

                  {step === 3 && (
                    <form id="estimate-quote-form" onSubmit={submitQuote} data-analytics-whatsapp>
                      <div className="grid gap-4 lg:grid-cols-2">
                        <aside className="relative isolate overflow-hidden rounded-2xl border border-[#C48B3B]/40 bg-[#14110F] p-5 text-[#F7F4EF] sm:p-7">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -z-10"
                            style={{ background: "radial-gradient(circle at 100% 0%, rgba(196,139,59,.18), transparent 46%)" }}
                          />
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C48B3B]">Your Project Brief</span>
                          <h2 className="mt-2 font-display text-2xl sm:text-3xl">A clear plan, ready to share.</h2>
                          <div className="mt-5 flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-3">
                            <div className="w-24 shrink-0 rounded-lg bg-[#F7F4EF] p-1.5">
                              {activeTab === "wall" ? (
                                <WallSpaceIllustration type={wallSpaces.find((space) => space.id === wallSpace)?.type ?? "feature"} />
                              ) : activeTab === "kitchen" ? (
                                <KitchenPlan shape={kitchenShape} />
                              ) : (
                                <HomeScopeIllustration scope={scope} />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#C48B3B]">Selected space</p>
                              <p className="mt-1 text-sm font-bold text-white">
                                {activeTab === "wall" ? wallSpace : activeTab === "kitchen" ? `${kitchenShape} Kitchen` : scope}
                              </p>
                            </div>
                          </div>
                          <dl className="mt-5 space-y-3 text-xs sm:text-sm">
                            <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                              <dt className="text-white/65">Dimensions</dt>
                              <dd className="text-right font-semibold">
                                {activeTab === "wall"
                                  ? `${length} × ${width} × ${wallHeight} ft`
                                  : activeTab === "kitchen"
                                    ? `${kitchenLength} run`
                                    : `${scope} · ${wardrobeHeight} wardrobe`}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                              <dt className="text-white/65">Net Area</dt>
                              <dd className="font-semibold">{activeTab === "wall" ? `${netArea} sq.ft` : "To be confirmed at measurement"}</dd>
                            </div>
                            <div className="border-b border-white/10 pb-2">
                              <dt className="text-white/65">Selected Finish Range</dt>
                              <dd className="mt-1 font-semibold text-[#F7F4EF]">
                                {ranges[activeTab].find((range) => range.id === selectedRange)?.title}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-white/65">Optional Add-ons</dt>
                              <dd className="mt-1 font-semibold text-[#F7F4EF]">
                                {[
                                  addons.lights ? "LED / Profile / COB / Fancy Lights" : null,
                                  addons.tv ? "Custom TV Unit / Framing" : null,
                                ].filter(Boolean).join(" · ") || "None selected"}
                              </dd>
                            </div>
                          </dl>
                          <div className="mt-6 grid gap-2 border-t border-white/10 pt-4 text-[11px] font-semibold text-[#F7F4EF]/90">
                            <span className="flex items-center gap-2"><MapPin size={14} className="text-[#C48B3B]" /> Free Etawah Site Measurement</span>
                            <span className="flex items-center gap-2"><MessageCircle size={14} className="text-[#C48B3B]" /> Itemised Quote on WhatsApp</span>
                            <span className="flex items-center gap-2"><Tag size={14} className="text-[#C48B3B]" /> Direct Wholesale Rates</span>
                          </div>
                        </aside>

                        <div className="rounded-2xl border border-[#8B4F1F]/15 bg-white p-5 shadow-lg sm:p-7">
                          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B4F1F]">Final step • WhatsApp quote</span>
                          <h2 className="mt-2 font-sans text-xl font-bold text-[#1F1916] sm:text-2xl">Where should our team send your estimate?</h2>
                          <p className="mt-2 text-sm text-[#5C5148]">Your space, dimensions, finish and add-ons will be included in the brief.</p>
                          <div className="mt-5 grid gap-4">
                            <FormField label="Full Name" required icon={<UserRound size={15} />}>
                              <input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className={`${inputClass} pl-10`} />
                            </FormField>
                            <FormField label="10-digit Mobile Number" required icon={<Phone size={15} />}>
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
                                className={`${inputClass} pl-10`}
                              />
                            </FormField>
                            <FormField label="Email" optional icon={<Mail size={15} />}>
                              <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className={`${inputClass} pl-10`} />
                            </FormField>
                            <FormField label="City / Area" icon={<MapPin size={15} />}>
                              <input autoComplete="address-level2" value={city} onChange={(event) => setCity(event.target.value)} className={`${inputClass} pl-10`} />
                            </FormField>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {["Etawah", "Bharthana", "Saifai", "Auraiya", "Mainpuri", "Other"].map((area) => {
                              const selected = area === "Other"
                                ? !["Etawah", "Bharthana", "Saifai", "Auraiya", "Mainpuri"].includes(city)
                                : city === area;
                              return (
                                <button
                                  key={area}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => setCity(area === "Other" ? "" : area)}
                                  className={`rounded-full border px-3 py-1.5 text-[10px] font-bold transition ${
                                    selected
                                      ? "border-[#C48B3B] bg-[#14110F] text-[#C48B3B]"
                                      : "border-[#8B4F1F]/20 text-[#5C5148] hover:border-[#C48B3B]"
                                  }`}
                                >
                                  {area}
                                </button>
                              );
                            })}
                          </div>
                          <p className="mt-4 text-xs text-[#6E6259]">Your brief will open in WhatsApp to +91 7017237170.</p>
                        </div>
                      </div>
                    </form>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="fixed inset-x-0 bottom-[41px] z-[30] border-t border-[#E8DDD0] bg-white/95 px-4 py-3 shadow-[0_-6px_18px_rgba(31,25,22,.08)] backdrop-blur-md md:sticky md:inset-x-auto md:bottom-0 md:z-20 md:-mx-10 md:px-10">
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
                      className="btn-gold-shimmer inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#8B4F1F] px-5 py-3 text-xs font-bold tracking-wide text-white transition hover:bg-[#6E3D16] sm:px-6 sm:text-sm"
                    >
                      NEXT <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="estimate-quote-form"
                      className="btn-gold-shimmer inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#C48B3B] px-4 py-3 text-xs font-bold tracking-wide text-[#14110F] transition hover:bg-[#D8A653] sm:px-6 sm:text-sm"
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
                  <span className="mt-3 block text-xs font-bold uppercase tracking-[0.15em] text-[#C48B3B]">Step 0{index + 1}</span>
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
  "mt-2 w-full rounded-xl border border-[#E8DDD0] bg-white py-3 pl-10 pr-4 text-sm font-normal text-[#1F1916] outline-none transition placeholder:text-[#8C8178] focus:border-[#C48B3B] focus:ring-2 focus:ring-[#C48B3B]/20";

function FormField({
  label,
  required = false,
  optional = false,
  icon,
  children,
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-semibold text-[#1F1916]">
      <span className="inline-flex items-center gap-1.5">
        {icon && <span className="text-[#C48B3B]">{icon}</span>}
        {label}
        {required && <span className="text-[#8B4F1F]">*</span>}
        {optional && <span className="text-xs font-normal text-[#6E6259]">(optional)</span>}
      </span>
      <span className="relative block">
        {icon && <span aria-hidden="true" className="absolute left-3 top-[calc(50%+0.25rem)] -translate-y-1/2 text-[#C48B3B]">{icon}</span>}
        {children}
      </span>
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
      className={`relative flex min-h-28 flex-col items-start justify-between rounded-2xl bg-white p-3 text-left transition-all ${
        selected
          ? "border-2 border-[#C48B3B] text-[#8B4F1F] shadow-[0_14px_34px_-10px_rgba(196,139,59,0.35)]"
          : "border border-[#8B4F1F]/15 text-[#5C5148] shadow-sm hover:-translate-y-1 hover:shadow-xl"
      }`}
    >
      <span className="flex h-6 w-full justify-end">{selected && <SelectedPill />}</span>
      {icon}
      <span className="mt-3 flex w-full items-center justify-between gap-1 text-sm font-bold text-[#1F1916]">
        {label}
      </span>
    </button>
  );
}

function SelectedPill() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#C48B3B] px-2 py-1 text-[9px] font-bold text-[#14110F] shadow-sm">
      <Check size={11} /> Selected
    </span>
  );
}

function LiveBlueprint({
  width,
  height,
  wallCount,
  doorCutouts,
  windowCutouts,
  grossArea,
  netArea,
}: {
  width: number;
  height: number;
  wallCount: number;
  doorCutouts: number;
  windowCutouts: number;
  grossArea: number;
  netArea: number;
}) {
  return (
    <aside className="relative isolate overflow-hidden rounded-2xl border border-[#C48B3B]/40 bg-[#14110F] p-4 text-[#F7F4EF] lg:col-span-5 sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(circle at 95% 0%, rgba(196,139,59,.2), transparent 52%)" }}
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C48B3B]">Live Blueprint</span>
          <h3 className="mt-1 flex items-center gap-2 font-display text-xl"><Ruler size={16} className="text-[#C48B3B]" /> Wall Elevation</h3>
        </div>
        <span className="rounded-full border border-[#C48B3B]/30 px-2.5 py-1 text-[10px] font-semibold text-[#F7F4EF]/75">
          {wallCount} {wallCount === 1 ? "wall" : "walls"}
        </span>
      </div>
      <svg viewBox="0 0 260 155" role="img" aria-label={`Wall blueprint ${width} feet wide by ${height} feet high`} className="mt-3 h-36 w-full">
        <path d="M48 18h164v106H48z" fill="#F7F4EF" fillOpacity=".08" stroke="#C48B3B" strokeWidth="1.5" />
        <path d="M54 24h152v94H54z" fill="#F7F4EF" fillOpacity=".04" stroke="#F7F4EF" strokeOpacity=".35" />
        <path d="M66 31h58v79H66z" fill="#8B4F1F" fillOpacity=".35" stroke="#C48B3B" strokeOpacity=".8" />
        <path d="M134 31h58v79h-58z" fill="#8B4F1F" fillOpacity=".22" stroke="#C48B3B" strokeOpacity=".8" />
        <path d="M52 128h156M42 24v94" stroke="#C48B3B" strokeWidth="1" />
        <path d="M52 128l5-3v6zm156 0-5-3v6zM42 24l-3 5h6zm0 94-3-5h6z" fill="#C48B3B" />
        <path d="M151 80v38m0-38a38 38 0 0 1 38 38" fill="none" stroke="#C48B3B" strokeWidth="1.5" />
        <path d="M76 88h38v20H76zM81 93h28v10H81z" fill="none" stroke="#C48B3B" strokeWidth="1.5" />
        <text x="130" y="148" textAnchor="middle" fontSize="9" fill="#C48B3B">{width} ft WALL WIDTH</text>
        <text x="17" y="74" textAnchor="middle" fontSize="8" fill="#C48B3B" transform="rotate(-90 17 74)">{height} ft HEIGHT</text>
      </svg>
      <div className="mt-1 flex items-end gap-2">
        <span className="font-display text-5xl font-semibold leading-none text-[#C48B3B]">~{netArea}</span>
        <span className="pb-1 text-sm font-semibold text-[#F7F4EF]/75">sq.ft net area</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3 text-xs">
        <span className="text-[#F7F4EF]/65">Gross Area</span>
        <span className="text-right font-semibold">{grossArea} sq.ft</span>
        <span className="flex items-center gap-1.5 text-[#F7F4EF]/65"><DoorOpen size={13} className="text-[#C48B3B]" /> Cutouts Deducted</span>
        <span className="text-right font-semibold">{doorCutouts * 21 + windowCutouts * 16} sq.ft</span>
        <span className="flex items-center gap-1.5 text-[#F7F4EF]/65"><PanelsTopLeft size={13} className="text-[#C48B3B]" /> Door / Window</span>
        <span className="text-right font-semibold">{doorCutouts} / {windowCutouts}</span>
        <span className="flex items-center gap-1.5 text-[#F7F4EF]/65"><Clock3 size={13} className="text-[#C48B3B]" /> Estimated Install</span>
        <span className="text-right font-semibold">1–2 Days</span>
      </div>
    </aside>
  );
}

function WallSpaceIllustration({ type }: { type: string }) {
  return (
    <svg
      viewBox="0 0 240 142"
      role="img"
      aria-label={`${type} architectural 2D plan`}
      className="h-28 w-full rounded-lg bg-[#F7F4EF] sm:h-32"
    >
      <rect x="8" y="8" width="224" height="126" rx="5" fill="#FFFFFF" stroke="#8B4F1F" strokeOpacity=".3" />
      {type === "feature" && (
        <>
          <rect x="25" y="20" width="190" height="98" fill="#F7F4EF" stroke="#1F1916" strokeWidth="2" />
          <rect x="34" y="28" width="43" height="82" fill="#8B4F1F" fillOpacity=".12" />
          <rect x="163" y="28" width="43" height="82" fill="#8B4F1F" fillOpacity=".12" />
          {[40, 48, 56, 64, 171, 179, 187, 195].map((x) => (
            <path key={x} d={`M${x} 29v80`} stroke="#8B4F1F" strokeWidth="2" />
          ))}
          <path d="M80 28h78v63H80z" fill="#EEE9E1" stroke="#C48B3B" strokeWidth="1.5" />
          <path d="M84 33 151 82M104 29l-20 22m65-18-43 50" stroke="#8B4F1F" strokeOpacity=".2" strokeWidth="1.2" />
          <path d="M78 25v70M160 25v70" stroke="#C48B3B" strokeWidth="2" />
          <rect x="101" y="42" width="36" height="31" rx="2" fill="#1F1916" stroke="#C48B3B" strokeWidth="1.5" />
          <path d="M117 73v6m-20 14h79v11H97z" fill="#8B4F1F" fillOpacity=".25" stroke="#1F1916" strokeWidth="1.5" />
          <path d="M98 91h78" stroke="#C48B3B" strokeWidth="1.5" />
        </>
      )}
      {type === "room" && (
        <>
          <path d="M28 25h184v84h-67m-38 0H28z" fill="#F7F4EF" stroke="#1F1916" strokeWidth="7" strokeLinejoin="round" />
          <path d="M28 25h184M28 25v84M212 25v84M28 109h49m70 0h65" stroke="#C48B3B" strokeWidth="2" />
          <path d="M78 25v-6h48v6M28 62h-7v30h7" fill="none" stroke="#C48B3B" strokeWidth="3" />
          <path d="M140 109v-38a38 38 0 0 1 38 38" fill="none" stroke="#8B4F1F" strokeWidth="1.5" />
          <rect x="76" y="49" width="88" height="43" rx="4" fill="#FFFFFF" stroke="#8B4F1F" strokeOpacity=".45" strokeDasharray="3 2" />
          <rect x="86" y="54" width="68" height="13" rx="3" fill="#8B4F1F" fillOpacity=".18" stroke="#8B4F1F" />
          <path d="M88 67v11m64-11v11M96 80h48" stroke="#8B4F1F" strokeWidth="2" />
          <text x="120" y="101" textAnchor="middle" fontSize="7" fill="#8B4F1F">SOFA · RUG</text>
        </>
      )}
      {type === "ceiling" && (
        <>
          <rect x="24" y="20" width="192" height="102" fill="#F7F4EF" stroke="#1F1916" strokeWidth="2.5" />
          <rect x="34" y="29" width="172" height="84" fill="none" stroke="#8B4F1F" strokeOpacity=".7" strokeWidth="2" />
          <rect x="44" y="38" width="152" height="66" fill="none" stroke="#C48B3B" strokeWidth="2" />
          <path d="M38 33h164v76H38z" fill="none" stroke="#C48B3B" strokeOpacity=".45" strokeWidth="1" />
          {[51, 91, 149, 189].map((x) => (
            <g key={x}>
              <circle cx={x} cy="33" r="3.5" fill="#C48B3B" />
              <circle cx={x} cy="109" r="3.5" fill="#C48B3B" />
            </g>
          ))}
          {[46, 194].map((x) => (
            <g key={x}>
              <circle cx={x} cy="71" r="3.5" fill="#C48B3B" />
              <circle cx={x} cy="49" r="2.5" fill="#8B4F1F" />
              <circle cx={x} cy="93" r="2.5" fill="#8B4F1F" />
            </g>
          ))}
          <circle cx="120" cy="71" r="6" fill="none" stroke="#1F1916" strokeWidth="1.5" />
          <path d="M120 65V47m5 24h20m-25 5v18m-5-18H95" stroke="#8B4F1F" strokeWidth="2" strokeLinecap="round" />
          <circle cx="120" cy="71" r="2" fill="#C48B3B" />
        </>
      )}
      {type === "combo" && (
        <>
          <path d="M25 21h190v30H25z" fill="#8B4F1F" fillOpacity=".1" stroke="#1F1916" strokeWidth="2" />
          <path d="M34 28h172v16H34z" fill="none" stroke="#C48B3B" strokeWidth="2" />
          {[49, 96, 144, 191].map((x) => <circle key={x} cx={x} cy="36" r="3" fill="#C48B3B" />)}
          <path d="M25 56h190v59H25z" fill="#F7F4EF" stroke="#1F1916" strokeWidth="2" />
          <rect x="34" y="62" width="43" height="46" fill="#8B4F1F" fillOpacity=".12" />
          <rect x="163" y="62" width="43" height="46" fill="#8B4F1F" fillOpacity=".12" />
          {[40, 49, 58, 67, 171, 180, 189, 198].map((x) => <path key={x} d={`M${x} 63v44`} stroke="#8B4F1F" strokeWidth="1.8" />)}
          <rect x="85" y="64" width="70" height="30" fill="#EEE9E1" stroke="#C48B3B" />
          <rect x="101" y="69" width="38" height="19" rx="2" fill="#1F1916" stroke="#C48B3B" />
          <path d="M81 98h78v9H81z" fill="#8B4F1F" fillOpacity=".3" stroke="#1F1916" />
        </>
      )}
    </svg>
  );
}

function KitchenPlan({ shape }: { shape: (typeof kitchenShapes)[number] }) {
  return (
    <svg
      viewBox="0 0 240 150"
      role="img"
      aria-label={`${shape} top-down kitchen plan with separated sink, drainboard, hob and prep zones`}
      className="h-28 w-full rounded-lg bg-[#F7F4EF] sm:h-32"
    >
      <rect x="8" y="8" width="224" height="134" rx="6" fill="#FFFFFF" stroke="#8B4F1F" strokeOpacity=".3" />
      {shape === "L-Shaped" && (
        <>
          <path d="M24 25h36v96h-36zM24 91h192v30H24z" fill="#8B4F1F" fillOpacity=".16" stroke="#1F1916" strokeWidth="2" />
          <path d="M29 30h26v86H29zM29 96h182v20H29z" fill="none" stroke="#C48B3B" strokeOpacity=".8" />
          <rect x="31" y="39" width="22" height="27" rx="2" fill="#FFFFFF" stroke="#1F1916" strokeWidth="1.5" />
          <path d="M34 70h16v13H34zM37 73v7m5-7v7m5-7v7" fill="none" stroke="#C48B3B" strokeWidth="1.2" />
          <text x="42" y="91" textAnchor="middle" fontSize="7" fill="#8B4F1F">SINK</text>
          <rect x="142" y="95" width="42" height="22" rx="2" fill="#F7F4EF" stroke="#1F1916" strokeWidth="1.5" />
          {[150, 176].map((x) => [102, 110].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="none" stroke="#C48B3B" strokeWidth="1.3" />))}
          <text x="163" y="88" textAnchor="middle" fontSize="7" fill="#8B4F1F">4-BURNER HOB</text>
          <text x="89" y="110" textAnchor="middle" fontSize="7" fill="#8B4F1F">CLEAR PREP</text>
        </>
      )}
      {shape === "U-Shaped" && (
        <>
          <path d="M24 24h36v98H24zM24 24h192v36H24zM180 24h36v98h-36z" fill="#8B4F1F" fillOpacity=".16" stroke="#1F1916" strokeWidth="2" />
          <path d="M29 29h26v88H29zM29 29h182v26H29zM185 29h26v88h-26z" fill="none" stroke="#C48B3B" strokeOpacity=".8" />
          <rect x="31" y="73" width="22" height="35" rx="2" fill="#F7F4EF" stroke="#1F1916" strokeWidth="1.5" />
          {[37, 47].map((x) => [79, 91].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="none" stroke="#C48B3B" strokeWidth="1.2" />))}
          <text x="42" y="115" textAnchor="middle" fontSize="6.5" fill="#8B4F1F">4-BURNER HOB</text>
          <rect x="92" y="30" width="43" height="23" rx="2" fill="#FFFFFF" stroke="#1F1916" strokeWidth="1.5" />
          <path d="M139 32v19m4-19v19m4-19v19" stroke="#C48B3B" strokeWidth="1.2" />
          <text x="113" y="50" textAnchor="middle" fontSize="6.5" fill="#8B4F1F">SINK + DRAIN</text>
          <path d="M186 70h24v34h-24zM190 74h16v26h-16z" fill="#F7F4EF" stroke="#C48B3B" strokeWidth="1.2" />
          <text x="198" y="112" textAnchor="middle" fontSize="6" fill="#8B4F1F">PREP</text>
        </>
      )}
      {shape === "Straight" && (
        <>
          <path d="M22 55h196v55H22z" fill="#8B4F1F" fillOpacity=".16" stroke="#1F1916" strokeWidth="2" />
          <path d="M28 61h184v43H28z" fill="none" stroke="#C48B3B" strokeOpacity=".8" />
          <rect x="34" y="66" width="43" height="31" rx="2" fill="#FFFFFF" stroke="#1F1916" strokeWidth="1.5" />
          <path d="M38 70h35v15H38zM41 88h29m-26 3v4m7-4v4m7-4v4m7-4v4" fill="none" stroke="#C48B3B" strokeWidth="1.2" />
          <text x="55" y="105" textAnchor="middle" fontSize="7" fill="#8B4F1F">SINK + DRAIN</text>
          <text x="122" y="84" textAnchor="middle" fontSize="8" fontWeight="600" fill="#8B4F1F">WIDE PREP COUNTER</text>
          <rect x="169" y="65" width="39" height="33" rx="2" fill="#F7F4EF" stroke="#1F1916" strokeWidth="1.5" />
          {[177, 198].map((x) => [73, 89].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="none" stroke="#C48B3B" strokeWidth="1.2" />))}
          <text x="188" y="106" textAnchor="middle" fontSize="7" fill="#8B4F1F">4-BURNER HOB</text>
        </>
      )}
      {shape === "Parallel" && (
        <>
          <path d="M23 23h194v37H23zM23 91h194v37H23z" fill="#8B4F1F" fillOpacity=".16" stroke="#1F1916" strokeWidth="2" />
          <path d="M29 29h182v25H29zM29 97h182v25H29z" fill="none" stroke="#C48B3B" strokeOpacity=".8" />
          <rect x="99" y="31" width="42" height="21" rx="2" fill="#F7F4EF" stroke="#1F1916" strokeWidth="1.5" />
          {[107, 133].map((x) => [37, 46].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="none" stroke="#C48B3B" strokeWidth="1.2" />))}
          <text x="120" y="27" textAnchor="middle" fontSize="7" fill="#8B4F1F">4-BURNER HOB · DRY ZONE</text>
          <rect x="40" y="100" width="47" height="20" rx="2" fill="#FFFFFF" stroke="#1F1916" strokeWidth="1.5" />
          <path d="M91 100v20m4-20v20m4-20v20" stroke="#C48B3B" strokeWidth="1.2" />
          <text x="64" y="118" textAnchor="middle" fontSize="6.5" fill="#8B4F1F">SINK + DRAIN</text>
          <path d="M126 64v22m-4-4 4 4 4-4" fill="none" stroke="#8B4F1F" strokeWidth="1.5" />
          <text x="149" y="78" textAnchor="middle" fontSize="7" fill="#8B4F1F">WALKWAY</text>
        </>
      )}
    </svg>
  );
}

function HomeScopeIllustration({ scope }: { scope: (typeof bhkScopes)[number] }) {
  if (scope === "Standalone Modular Wardrobe") {
    return (
      <svg viewBox="0 0 160 100" role="img" aria-label="Modular wardrobe front elevation" className="h-16 w-full">
        <rect x="18" y="10" width="124" height="82" fill="#F7F4EF" stroke="#1F1916" strokeWidth="2" />
        <path d="M20 12h120v18H20z" fill="#8B4F1F" fillOpacity=".15" stroke="#1F1916" />
        <path d="M24 34h75v54H24z" fill="#FFFFFF" stroke="#8B4F1F" />
        <path d="M49 34v54m25-54v54" stroke="#1F1916" strokeOpacity=".7" />
        <path d="M45 51v13m8-13v13m17-13v13m8-13v13" stroke="#C48B3B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M105 34h33v54h-33zM108 43h27m-27 12h27m-27 12h27m-27 12h27" fill="none" stroke="#8B4F1F" strokeOpacity=".65" />
        <path d="M103 32h37" stroke="#C48B3B" strokeWidth="2" />
      </svg>
    );
  }

  const roomCount = Number(scope.match(/\d/)?.[0] ?? 2);
  const partitionPaths: Record<number, string> = {
    1: "M91 17v66M24 53h67",
    2: "M80 17v66M24 49h56M80 52h57",
    3: "M78 17v66M137 17v66M24 50h54M78 52h59",
    4: "M80 17v66M137 17v66M24 50h113M80 50v33",
  };
  const roomLabels = roomCount === 1
    ? ["LIVING", "BED", "KITCHEN"]
    : roomCount === 2
      ? ["LIVING", "BED 1", "BED 2", "KITCHEN"]
      : roomCount === 3
        ? ["LIVING", "BED 1", "BED 2", "BED 3"]
        : ["LIVING", "BED 1", "BED 2", "BED 3", "KITCHEN"];

  return (
    <svg viewBox="0 0 160 100" role="img" aria-label={`${scope} architectural floor plan`} className="h-16 w-full">
      <rect x="16" y="10" width="128" height="80" rx="2" fill="#F7F4EF" stroke="#1F1916" strokeWidth="2" />
      <path d={partitionPaths[roomCount]} fill="none" stroke="#1F1916" strokeWidth="3" strokeLinejoin="round" />
      <path d="M16 12h128M18 88h35" stroke="#C48B3B" strokeWidth="2.5" />
      {roomLabels.map((label, index) => {
        const x = roomCount === 1 ? [55, 116, 55][index] : roomCount === 2 ? [48, 108, 108, 48][index] : roomCount === 3 ? [48, 108, 48, 108][index] : [48, 108, 48, 108, 48][index];
        const y = roomCount === 1 ? [34, 43, 69][index] : roomCount === 2 ? [34, 32, 69, 68][index] : roomCount === 3 ? [34, 32, 69, 68][index] : [34, 32, 68, 68, 34][index];
        return <text key={`${label}-${index}`} x={x} y={y} textAnchor="middle" fontSize="6" fontWeight="600" fill="#8B4F1F">{label}</text>;
      })}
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
  const ribbon = range.id === "value"
    ? "STARTER TIER"
    : range.id === "classic"
      ? "★ MOST POPULAR"
      : "SIGNATURE LUXURY";

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl text-left transition-all ${
        selected
          ? "border-2 border-[#C48B3B] bg-white shadow-[0_14px_34px_-10px_rgba(196,139,59,0.35)]"
          : "border border-[#8B4F1F]/15 bg-white shadow-sm hover:-translate-y-1 hover:border-[#C48B3B] hover:shadow-xl"
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F4EF]">
        {image ? (
          <img src={image} alt={`${range.title} local Parth Home Decor sample`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm font-semibold text-[#8B4F1F]">Parth Home Decor Finish</div>
        )}
        <span className="absolute left-3 top-3 rounded-full border border-[#C48B3B]/60 bg-[#14110F]/90 px-3 py-1.5 text-[9px] font-bold tracking-[0.12em] text-[#F7F4EF]">
          {range.id === "classic" && <Star size={11} fill="currentColor" className="mr-1 inline text-[#C48B3B]" />}
          {ribbon}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {selected && (
          <span className="mb-2 inline-flex w-fit items-center gap-1 rounded-full bg-[#C48B3B] px-2.5 py-1.5 text-[9px] font-bold text-[#14110F] shadow-sm">
            <Check size={11} /> Selected
          </span>
        )}
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#8B4F1F]">{range.subtitle}</span>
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
          <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${selected ? "border-[#C48B3B] bg-[#C48B3B] text-[#14110F]" : "border-[#C9BBAA]"}`}>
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
