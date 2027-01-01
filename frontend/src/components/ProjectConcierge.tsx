import { useState, type FormEvent } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Check,
  Clock3,
  Layers3,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  Sparkles,
  Star,
  UserRound,
} from "lucide-react";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const projectTypes = [
  "Wall Panels",
  "False Ceiling",
  "TV Unit",
  "Modular Kitchen",
  "Wardrobe",
  "Designer Lights",
  "Full Home",
] as const;
const propertyStages = ["New Home", "Renovation / Damp Wall", "Ready to Move"] as const;
const visitDays = ["Today", "Tomorrow", "This Weekend"] as const;
const visitTimes = ["Morning 9–1", "Afternoon 1–5", "Evening 5–9"] as const;
const areas = ["Etawah", "Bharthana", "Saifai", "Auraiya", "Mainpuri", "Other"] as const;

const promises = [
  { title: "Free Doorstep Measurement", icon: Ruler },
  { title: "Touch Live Samples", icon: Layers3 },
  { title: "Clear Itemised WhatsApp Quote", icon: MessageCircle },
  { title: "1–3 Day Clean Finish", icon: Sparkles },
] as const;

export function ProjectConcierge({ onSubmitted }: { onSubmitted?: () => void }) {
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
  const [stage, setStage] = useState<(typeof propertyStages)[number]>(propertyStages[0]);
  const [visitDay, setVisitDay] = useState<(typeof visitDays)[number]>(visitDays[0]);
  const [visitTime, setVisitTime] = useState<(typeof visitTimes)[number]>(visitTimes[0]);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [area, setArea] = useState<(typeof areas)[number]>(areas[0]);
  const [otherArea, setOtherArea] = useState("");
  const [error, setError] = useState("");

  const toggleProject = (project: string) => {
    setSelectedProjects((current) =>
      current.includes(project)
        ? current.filter((item) => item !== project)
        : [...current, project],
    );
    setError("");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedProjects.length === 0) {
      setError("Select at least one project type to build your brief.");
      return;
    }
    if (area === "Other" && !otherArea.trim()) {
      setError("Please enter your area.");
      return;
    }

    const areaName = area === "Other" ? otherArea.trim() : area;
    const message = [
      "Hi Parth Home Decor, I would like to plan a project consultation.",
      "",
      `Project Type(s): ${selectedProjects.join(", ")}`,
      `Property Stage: ${stage}`,
      `Preferred Visit: ${visitDay} · ${visitTime}`,
      `Name: ${name.trim()}`,
      `Mobile: ${mobile}`,
      `Area: ${areaName}`,
    ].join("\n");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    onSubmitted?.();
  };

  const chipClass = (selected: boolean) =>
    `inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition ${
      selected
        ? "border-[#C48B3B] bg-[#14110F] text-[#F7F4EF] shadow-sm"
        : "border-[#8B4F1F]/20 bg-white text-[#5C5148] hover:border-[#C48B3B] hover:text-[#14110F]"
    }`;

  return (
    <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#C48B3B]/40 bg-white shadow-2xl lg:grid-cols-[0.86fr_1.14fr]">
      <aside className="relative isolate overflow-hidden bg-[#14110F] p-6 text-[#F7F4EF] sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-50"
          style={{
            background:
              "radial-gradient(circle at 8% 8%, rgba(196,139,59,.24), transparent 38%), radial-gradient(circle at 100% 100%, rgba(139,79,31,.2), transparent 44%)",
          }}
        />
        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C48B3B]">
          <Sparkles size={14} /> Parth Home Decor Concierge
        </span>
        <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
          What Happens Next?
        </h2>
        <ol className="mt-7 space-y-5">
          {promises.map(({ title, icon: Icon }, index) => (
            <li key={title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C48B3B]/35 bg-[#C48B3B]/10 text-[#C48B3B]">
                <Icon size={18} />
              </span>
              <span>
                <span className="block text-[10px] font-bold tracking-[0.16em] text-[#C48B3B]">
                  0{index + 1}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-[#F7F4EF]">
                  {title}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-8 border-t border-white/15 pt-5">
          <div className="flex items-center gap-1 text-[#C48B3B]" aria-label="5.0 out of 5 stars">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} size={14} fill="currentColor" />
            ))}
            <span className="ml-1 text-xs font-bold text-[#F7F4EF]">5.0★ 360+ Reviews</span>
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs text-[#F7F4EF]/75">
            <Clock3 size={14} className="text-[#C48B3B]" /> Open 8 AM – 10 PM
          </p>
          <a
            href="tel:+917017237170"
            className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#F7F4EF] hover:text-[#C48B3B]"
          >
            <Phone size={14} className="text-[#C48B3B]" /> +91 7017237170
          </a>
        </div>
      </aside>

      <form
        onSubmit={submit}
        data-analytics-whatsapp
        className="min-w-0 p-5 sm:p-7 lg:p-8"
      >
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B4F1F]">
          <BadgeCheck size={15} className="text-[#C48B3B]" /> Your project, thoughtfully planned
        </div>
        <h3 className="mt-2 font-display text-2xl text-[#14110F] sm:text-3xl">
          Tell us what you have in mind
        </h3>

        <fieldset className="mt-5">
          <legend className="text-xs font-bold text-[#1F1916]">Project Type(s)</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {projectTypes.map((project) => {
              const selected = selectedProjects.includes(project);
              return (
                <button
                  key={project}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleProject(project)}
                  className={chipClass(selected)}
                >
                  {selected && <Check size={13} />} {project}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="text-xs font-bold text-[#1F1916]">Property Stage</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {propertyStages.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={stage === option}
                onClick={() => setStage(option)}
                className={chipClass(stage === option)}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="text-xs font-bold text-[#1F1916]">Preferred Slot</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {visitDays.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={visitDay === option}
                onClick={() => setVisitDay(option)}
                className={chipClass(visitDay === option)}
              >
                <CalendarDays size={13} /> {option}
              </button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {visitTimes.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={visitTime === option}
                onClick={() => setVisitTime(option)}
                className={chipClass(visitTime === option)}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="min-w-0 text-xs font-bold text-[#1F1916]">
            Name
            <span className="relative mt-1.5 block">
              <UserRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C48B3B]" />
              <input
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-[#8B4F1F]/20 bg-white py-2.5 pl-10 pr-3 text-sm font-normal text-[#14110F] outline-none placeholder:text-[#8C8178] focus:border-[#C48B3B] focus:ring-2 focus:ring-[#C48B3B]/15"
              />
            </span>
          </label>
          <label className="min-w-0 text-xs font-bold text-[#1F1916]">
            10-digit Mobile
            <span className="relative mt-1.5 block">
              <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C48B3B]" />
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
                placeholder="10-digit number"
                className="w-full rounded-xl border border-[#8B4F1F]/20 bg-white py-2.5 pl-10 pr-3 text-sm font-normal text-[#14110F] outline-none placeholder:text-[#8C8178] focus:border-[#C48B3B] focus:ring-2 focus:ring-[#C48B3B]/15"
              />
            </span>
          </label>
        </div>

        <fieldset className="mt-4">
          <legend className="text-xs font-bold text-[#1F1916]">Area</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {areas.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={area === option}
                onClick={() => setArea(option)}
                className={chipClass(area === option)}
              >
                {area === option && <MapPin size={13} />} {option}
              </button>
            ))}
          </div>
          {area === "Other" && (
            <label className="mt-2 block text-xs font-bold text-[#1F1916]">
              Your area
              <input
                required
                value={otherArea}
                onChange={(event) => {
                  setOtherArea(event.target.value);
                  setError("");
                }}
                placeholder="Enter your area"
                className="mt-1.5 w-full rounded-xl border border-[#8B4F1F]/20 px-4 py-2.5 text-sm font-normal text-[#14110F] outline-none placeholder:text-[#8C8178] focus:border-[#C48B3B] focus:ring-2 focus:ring-[#C48B3B]/15"
              />
            </label>
          )}
        </fieldset>

        {error && <p role="alert" className="mt-3 text-xs font-semibold text-[#8B4F1F]">{error}</p>}
        <button
          type="submit"
          className="btn-gold-shimmer button-sheen mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C48B3B] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#14110F] transition hover:bg-[#D8A653] sm:text-sm"
        >
          Send Priority Brief on WhatsApp <span aria-hidden="true">→</span>
        </button>
        <p className="mt-2 text-center text-[10px] text-[#6E6259]">
          Opens WhatsApp to +91 7017237170 with your selected details.
        </p>
      </form>
    </div>
  );
}
