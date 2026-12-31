import { Link } from "react-router-dom";
import { PageShell } from "./PageShell";

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <PageShell>
      <section className="bg-[#FAF4EC] py-10 md:py-14">
        <div className="container-luxury max-w-4xl">
          <Link to="/" className="text-xs font-semibold text-[#8B4F1F] hover:underline">
            Parth Home Decor
          </Link>
          <h1 className="mt-5 font-sans text-4xl font-bold leading-tight text-[#1F1916] md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-600">{intro}</p>
          <p className="mt-3 text-xs text-neutral-500">Last updated: {updated}</p>
        </div>
      </section>
      <article className="bg-white py-14 md:py-20">
        <div className="container-luxury max-w-4xl">
          <div className="space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-sans text-2xl font-bold text-[#1F1916] md:text-3xl">
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-sm leading-7 text-neutral-600 md:text-base">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-neutral-600 md:text-base">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B4F1F]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <section className="mt-14 border-t border-stone-200 pt-8 text-sm leading-7 text-neutral-600">
            <h2 className="font-sans text-xl font-bold text-[#1F1916]">Showroom &amp; Grievance Officer</h2>
            <p className="mt-3">
              Address: Near Bharthana Chauraha, NH-19 Service Road, Near Sai Cold Store, Etawah,
              Uttar Pradesh - 206001
            </p>
            <p className="mt-2">
              Phone: <a href="tel:+917017237170" className="font-semibold text-[#8B4F1F]">+91 7017237170</a>
              {" · "}Email:{" "}
              <a href="mailto:parthhomedecoretawah@gmail.com" className="font-semibold text-[#8B4F1F]">
                parthhomedecoretawah@gmail.com
              </a>
            </p>
            <p className="mt-3 font-semibold text-[#1F1916]">Grievance Officer: Parth Home Decor / Parth Traders</p>
            <p>Response SLA: within 7 working days.</p>
          </section>
        </div>
      </article>
    </PageShell>
  );
}
