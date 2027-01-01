import { useState } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, MessageCircle, Clock, Navigation, Copy } from "lucide-react";
import { PageShell, SectionHeading } from "../components/PageShell";
import { useDocumentMetadata } from "../hooks/useDocumentMetadata";
import { companyInfo, businessHours } from "../data/siteData";
import { ShowroomStatusPill } from "../components/ShowroomStatusPill";
import { CopyToast } from "../components/CopyToast";
import { AmbientAccents } from "../components/AmbientAccents";
import { ProjectConcierge } from "../components/ProjectConcierge";

const info = [
  { icon: Phone, label: "Call", value: companyInfo.phone, href: `tel:${companyInfo.phone}` },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: companyInfo.whatsapp,
    href: companyInfo.whatsappLink,
  },
  { icon: Mail, label: "Email", value: companyInfo.email, href: `mailto:${companyInfo.email}` },
  {
    icon: MapPin,
    label: "Address",
    value: companyInfo.address,
    href: `https://maps.google.com/?q=${encodeURIComponent(companyInfo.address)}`,
  },
];

const directionsUrl = "https://www.google.com/maps/search/?api=1&query=26.7891,79.0241";

export default function ContactPage() {
  const [copied, setCopied] = useState("");
  const copyText = async (text: string, label: string) => {
    await navigator.clipboard?.writeText(text);
    setCopied(label);
    window.setTimeout(() => setCopied(""), 2500);
  };
  useDocumentMetadata(
    "Contact — Parth Home Decor",
    "Visit our showroom or book a consultation. Reach Parth Home Decor by phone, WhatsApp or email.",
  );

  return (
    <PageShell>
      {/* Hero */}
      <section className="container-luxury relative isolate overflow-hidden py-12 md:py-16">
        <AmbientAccents />
        <div className="relative z-10">
        <motion.span
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-xs uppercase tracking-[0.3em] text-accent"
        >
          Get in touch
        </motion.span>
        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-5 max-w-4xl font-display text-4xl text-balance md:text-5xl lg:text-7xl"
        >
          Let's begin a conversation.
        </motion.h1>
        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mt-6 max-w-2xl text-muted-foreground"
        >
          Tell us about your project. Instant response on WhatsApp (8 AM – 10 PM).
        </motion.p>
        </div>
      </section>

      {/* Info cards */}
      <section className="container-luxury">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {info.map((it) => (
            <motion.div
              key={it.label}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="group min-w-0 rounded-sm border border-border bg-card p-5 transition-all hover:border-accent hover:luxury-shadow sm:p-5 lg:p-4 xl:p-6"
            >
              <it.icon className="text-accent" size={22} strokeWidth={1.5} />
              <div className="mt-5 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {it.label}
              </div>
              <div
                className={`mt-2 min-w-0 ${it.label === "Email" ? "text-[13px] whitespace-nowrap sm:text-sm lg:text-[13px] xl:text-sm" : "text-sm break-words"}`}
              >
                <a
                  href={it.href}
                  target={it.label === "Address" || it.label === "WhatsApp" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  {it.value}
                </a>
                {(it.label === "Call" || it.label === "Address") && (
                  <button type="button" aria-label={`Copy ${it.label}`} onClick={() => copyText(it.value, it.label)} className="ml-2 inline-flex text-[#8B4F1F] align-middle"><Copy size={14} /></button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-luxury mt-16">
        <ProjectConcierge />
      </section>

      <section className="container-luxury mt-12 grid gap-6 pb-10 md:grid-cols-2">
        <div className="rounded-2xl border border-[#8B4F1F]/15 bg-white p-6 shadow-sm sm:p-8">
          <Clock className="text-[#C48B3B]" size={22} strokeWidth={1.5} />
          <h2 className="mt-4 font-display text-2xl text-[#14110F]">Showroom Hours</h2>
          <div className="mt-3"><ShowroomStatusPill /></div>
          <ul className="mt-5 space-y-3 text-sm">
            {businessHours.map((hours) => (
              <li key={hours.day} className="flex items-center justify-between border-b border-[#8B4F1F]/10 pb-2 last:border-0">
                <span className="text-[#6E6259]">{hours.day}</span>
                <span className="font-medium text-[#1F1916]">{hours.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[#8B4F1F]/15 bg-white p-4 shadow-sm sm:p-5">
          <iframe
            title="Parth Home Decor showroom map"
            src={companyInfo.mapEmbedUrl}
            className="h-64 w-full rounded-xl"
            loading="lazy"
          />
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#8B4F1F] px-5 py-3 text-sm font-semibold text-[#8B4F1F] transition hover:bg-[#FAF4EC]"
          >
            <Navigation size={15} /> Get Directions on Google Maps
          </a>
        </div>
      </section>

      <section className="container-luxury mt-28 mb-12">
        <SectionHeading
          eyebrow="Visit"
          title="Walk through our showroom."
          description="Experience finishes, sample modular kitchens and lighting layouts in person. Appointments recommended."
          align="center"
        />
      </section>
      <CopyToast visible={Boolean(copied)} label={copied} />
    </PageShell>
  );
}
