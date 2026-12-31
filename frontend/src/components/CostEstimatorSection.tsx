import { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import pvcPanels from "../assets/products/pvc-panels.png";
import wpcPanels from "../assets/products/wpc-panels.png";
import uvSheets from "../assets/products/uv-sheets.png";
import profileLights from "../assets/products/profile-lights.png";
import { LegalDisclosure } from "./LegalDisclosure";

type PackageId = "pvc" | "wpc" | "uv" | "lighting" | "custom";

const packageOptions: {
  id: PackageId;
  title: string;
  rate: number;
  description: string;
  image: string;
}[] = [
  { id: "pvc", title: "Basic PVC Wall / Ceiling Panel", rate: 49, description: "Budget-friendly, waterproof & quick install.", image: pvcPanels },
  { id: "wpc", title: "Fluted / WPC Louvers Panel", rate: 110, description: "Modern ribbed wooden look for TV units & walls.", image: wpcPanels },
  { id: "uv", title: "UV Marble Sheet / UV Roll", rate: 95, description: "High-gloss seamless marble finish.", image: uvSheets },
  { id: "lighting", title: "Designer Lighting Combo", rate: 165, description: "Fluted/UV Panel + COB & LED Profile Lighting.", image: profileLights },
  { id: "custom", title: "Customise Your Own", rate: 0, description: "Mix and match materials for a combined rate.", image: pvcPanels },
];

const customOptions = [
  { id: "pvc", label: "PVC Panel", rate: 49 },
  { id: "wpc", label: "Fluted / WPC", rate: 110 },
  { id: "uv", label: "UV Sheet / Roll", rate: 95 },
  { id: "molding", label: "French Molding & Gold Trim", rate: 30 },
  { id: "ceiling", label: "False Ceiling", rate: 45 },
  { id: "lights", label: "COB / Profile Lights", rate: 165 },
] as const;

const addOns = [
  { id: "lights", label: "LED Profile / COB Lights", cost: 165 },
  { id: "gold", label: "Gold Trim / French Molding", cost: 30 },
  { id: "framing", label: "Existing Wall Framing", cost: 40 },
] as const;

export function CostEstimatorSection() {
  const [step, setStep] = useState(1);
  const [upgrade, setUpgrade] = useState("TV Unit Wall");
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(10);
  const [packageId, setPackageId] = useState<PackageId>("pvc");
  const [customItems, setCustomItems] = useState<string[]>([]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [quotationReady, setQuotationReady] = useState(false);

  const area = width * height;
  const selectedPackage = packageOptions.find((option) => option.id === packageId) ?? packageOptions[0];
  const customRate = customOptions
    .filter((option) => customItems.includes(option.id))
    .reduce((total, option) => total + option.rate, 0);
  const materialRate = packageId === "custom" ? customRate : selectedPackage.rate;
  const addOnRate = addOns
    .filter((option) => selectedAddOns.includes(option.id))
    .reduce((total, option) => total + option.cost, 0);
  const baseCost = area * materialRate;
  const addOnCost = area * addOnRate;
  const estimatedCost = baseCost + addOnCost;
  const minCost = Math.round(estimatedCost * 0.9);
  const maxCost = Math.round(estimatedCost * 1.15);
  const selectedAddOnLabels = addOns.filter((option) => selectedAddOns.includes(option.id));

  const selectedMaterials = useMemo(
    () =>
      packageId === "custom"
        ? customOptions.filter((option) => customItems.includes(option.id)).map((option) => option.label)
        : [selectedPackage.title],
    [customItems, packageId, selectedPackage.title],
  );

  const toggleCustom = (id: string) => {
    setCustomItems((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const next = () => {
    if (step === 2 && packageId === "custom" && customItems.length === 0) return;
    setStep((current) => Math.min(4, current + 1));
  };

  const generateQuotation = (event: React.FormEvent) => {
    event.preventDefault();
    setQuotationReady(true);
  };

  const whatsappMessage = `Approximate quotation from Parth Home Decor\nName: ${name}\nPhone: ${phone}\nCity: ${city}\nUpgrade: ${upgrade}\nArea: ${area} sq.ft\nMaterial: ${selectedMaterials.join(", ")}\nAdd-ons: ${selectedAddOnLabels.map((item) => item.label).join(", ") || "None"}\nEstimated budget: ₹${minCost.toLocaleString("en-IN")} – ₹${maxCost.toLocaleString("en-IN")}`;

  return (
    <section id="cost-estimator" className="bg-[#FAF4EC] py-24 md:py-32">
      <div className="container-luxury">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#8B4F1F]">
              Instant Cost Estimator
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-[#1F1916] md:text-6xl">
              Know your wall &amp; ceiling budget in 4 steps.
            </h2>
          </div>

          <div className="mt-10 rounded-lg border border-[#E8E3DD] bg-white p-5 shadow-[0_24px_70px_-38px_rgba(31,25,22,.45)] md:p-9">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5C5148]">
                Step {step} / 4
              </span>
              <span className="text-[10px] font-bold text-[#8B4F1F]">{Math.round((step / 4) * 100)}%</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#ECE8E3]">
              <div className="h-full rounded-full bg-[#8B4F1F] transition-all duration-500" style={{ width: `${(step / 4) * 100}%` }} />
            </div>

            {step === 1 && (
              <div className="mt-8">
                <h3 className="font-display text-3xl text-[#1F1916]">What do you want to upgrade?</h3>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {["TV Unit Wall", "Single Accent Wall", "False Ceiling", "Full Room Makeover"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setUpgrade(item)}
                      className={`flex items-center justify-between rounded-md border px-4 py-4 text-left text-sm font-semibold transition ${
                        upgrade === item ? "border-[#8B4F1F] bg-[#8B4F1F]/8 text-[#1F1916]" : "border-[#D9D3CD] text-[#5C5148]"
                      }`}
                    >
                      {item}
                      {upgrade === item && <Check size={17} className="text-[#8B4F1F]" />}
                    </button>
                  ))}
                </div>

                <h3 className="mt-9 font-display text-3xl text-[#1F1916]">How big is your wall / ceiling?</h3>
                <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.15fr] md:items-center">
                  <div>
                    <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                      <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#5C5148]">
                        Width (A)
                        <select value={width} onChange={(event) => setWidth(Number(event.target.value))} className="mt-2 w-full rounded-md border border-[#D9D3CD] bg-white px-3 py-3 text-sm text-[#1F1916]">
                          {[...Array(31)].map((_, index) => <option key={index} value={index + 1}>{index + 1} ft</option>)}
                        </select>
                      </label>
                      <span className="pb-3 font-display text-xl text-[#8B4F1F]">×</span>
                      <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#5C5148]">
                        Height (B)
                        <select value={height} onChange={(event) => setHeight(Number(event.target.value))} className="mt-2 w-full rounded-md border border-[#D9D3CD] bg-white px-3 py-3 text-sm text-[#1F1916]">
                          {[...Array(31)].map((_, index) => <option key={index} value={index + 1}>{index + 1} ft</option>)}
                        </select>
                      </label>
                    </div>
                    <div className="mt-5 rounded-md bg-[#FAF4EC] px-4 py-3 text-sm text-[#5C5148]">
                      Standard size has been set for your convenience.
                    </div>
                  </div>
                  <div className="relative flex aspect-[16/9] items-center justify-center rounded-md border border-[#D9D3CD] bg-[#FAF4EC]">
                    <div className="absolute left-1/2 top-3 -translate-x-1/2 text-[10px] font-bold text-[#5C5148]">{width} ft</div>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[#5C5148]">{height} ft</div>
                    <div className="h-[70%] w-[70%] border-2 border-[#8B4F1F] bg-white">
                      <div className="flex h-full items-center justify-center text-center">
                        <div>
                          <span className="block font-display text-3xl text-[#1F1916]">{area}</span>
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5C5148]">sq.ft</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="mt-8">
                <h3 className="font-display text-3xl text-[#1F1916]">Pick a material / style</h3>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {packageOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPackageId(option.id)}
                      className={`relative flex gap-4 rounded-md border p-3 text-left transition ${
                        packageId === option.id ? "border-[#8B4F1F] bg-[#8B4F1F]/6" : "border-[#D9D3CD]"
                      }`}
                    >
                      <img src={option.image} alt="" className="h-20 w-20 rounded object-cover" />
                      <div>
                        <span className="font-semibold text-[#1F1916]">{option.title}</span>
                        {option.rate > 0 && <span className="mt-1 block text-xs font-bold text-[#8B4F1F]">₹{option.rate}+/sq.ft*</span>}
                        <p className="mt-1 text-xs leading-relaxed text-[#5C5148]">{option.description}</p>
                      </div>
                      {packageId === option.id && <Check size={18} className="absolute right-3 top-3 text-[#8B4F1F]" />}
                    </button>
                  ))}
                </div>
                <LegalDisclosure className="mt-4" />
                {packageId === "custom" && (
                  <div className="mt-6 rounded-md border border-[#D9D3CD] bg-[#FAF4EC] p-5">
                    <h4 className="text-sm font-bold text-[#1F1916]">Mix &amp; match your materials</h4>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {customOptions.map((option) => (
                        <label key={option.id} className="flex items-center justify-between rounded-md border border-[#E8E3DD] bg-white px-4 py-3 text-sm text-[#1F1916]">
                          <span className="flex items-center gap-3">
                            <input type="checkbox" checked={customItems.includes(option.id)} onChange={() => toggleCustom(option.id)} className="accent-[#8B4F1F]" />
                            {option.label}
                          </span>
                          <span className="text-xs font-bold text-[#8B4F1F]">₹{option.rate}</span>
                        </label>
                      ))}
                    </div>
                    <p className="mt-4 text-sm font-semibold text-[#1F1916]">Live combined rate: ₹{customRate}/sq.ft*</p>
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="mt-8">
                <h3 className="font-display text-3xl text-[#1F1916]">Finish &amp; add-ons</h3>
                <p className="mt-3 text-sm text-[#5C5148]">Optional upgrades are calculated transparently per square foot.</p>
                <div className="mt-6 grid gap-3">
                  {addOns.map((option) => (
                    <label key={option.id} className={`flex items-center justify-between rounded-md border p-4 transition ${selectedAddOns.includes(option.id) ? "border-[#8B4F1F] bg-[#8B4F1F]/6" : "border-[#D9D3CD]"}`}>
                      <span className="flex items-center gap-3 text-sm font-semibold text-[#1F1916]">
                        <input type="checkbox" checked={selectedAddOns.includes(option.id)} onChange={() => toggleAddOn(option.id)} className="accent-[#8B4F1F]" />
                        {option.label}
                      </span>
                      <span className="text-sm font-bold text-[#8B4F1F]">+₹{option.cost}/sq.ft*</span>
                    </label>
                  ))}
                </div>
                <LegalDisclosure className="mt-4" />
                <div className="mt-6 rounded-md bg-[#FAF4EC] p-5">
                  <p className="text-sm text-[#5C5148]">Approximate add-on cost</p>
                  <p className="mt-2 font-display text-3xl text-[#1F1916]">₹{addOnCost.toLocaleString("en-IN")}</p>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="mt-8">
                <h3 className="font-display text-3xl text-[#1F1916]">Instant quotation</h3>
                <form onSubmit={generateQuotation} className="mt-6 grid gap-3 sm:grid-cols-3">
                  <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" className="rounded-md border border-[#D9D3CD] px-4 py-3 text-sm outline-none focus:border-[#8B4F1F]" />
                  <input required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone" inputMode="tel" className="rounded-md border border-[#D9D3CD] px-4 py-3 text-sm outline-none focus:border-[#8B4F1F]" />
                  <input required value={city} onChange={(event) => setCity(event.target.value)} placeholder="City" className="rounded-md border border-[#D9D3CD] px-4 py-3 text-sm outline-none focus:border-[#8B4F1F]" />
                  <button type="submit" className="sm:col-span-3 rounded-md bg-[#1F1916] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                    Show My Approximate Quotation
                  </button>
                </form>

                {quotationReady && (
                  <div className="mt-7 rounded-md border border-[#8B4F1F]/35 bg-[#FAF4EC] p-5 md:p-7">
                    <h4 className="font-display text-2xl text-[#1F1916]">Approximate Quotation</h4>
                    <dl className="mt-5 divide-y divide-[#E8E3DD] text-sm">
                      <div className="flex justify-between py-3"><dt className="text-[#5C5148]">Total Area</dt><dd className="font-semibold text-[#1F1916]">{area} sq.ft</dd></div>
                      <div className="flex justify-between gap-4 py-3"><dt className="text-[#5C5148]">Selected Material / Package</dt><dd className="text-right font-semibold text-[#1F1916]">{selectedMaterials.join(", ")}</dd></div>
                      <div className="flex justify-between gap-4 py-3"><dt className="text-[#5C5148]">Add-ons</dt><dd className="text-right font-semibold text-[#1F1916]">{selectedAddOnLabels.map((item) => item.label).join(", ") || "None"}</dd></div>
                      <div className="flex justify-between py-3"><dt className="text-[#5C5148]">Estimated Budget Range</dt><dd className="font-bold text-[#8B4F1F]">₹{minCost.toLocaleString("en-IN")} – ₹{maxCost.toLocaleString("en-IN")}</dd></div>
                    </dl>
                    <a
                      href={`https://wa.me/917017237170?text=${encodeURIComponent(whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 flex items-center justify-center gap-2 rounded-md bg-[#1F1916] px-5 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white"
                    >
                      <MessageCircle size={15} /> Send This Quotation on WhatsApp
                    </a>
                    <LegalDisclosure className="mt-4 text-center" />
                  </div>
                )}
              </div>
            )}

            <div className="mt-9 flex justify-between border-t border-[#E8E3DD] pt-6">
              <button
                type="button"
                onClick={() => setStep((current) => Math.max(1, current - 1))}
                disabled={step === 1}
                className="inline-flex items-center gap-2 rounded-md border border-[#D9D3CD] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1F1916] disabled:opacity-40"
              >
                <ChevronLeft size={15} /> Back
              </button>
              {step < 4 && (
                <button
                  type="button"
                  onClick={next}
                  disabled={step === 2 && packageId === "custom" && customItems.length === 0}
                  className="inline-flex items-center gap-2 rounded-md bg-[#1F1916] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white disabled:opacity-40"
                >
                  Next <ChevronRight size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
