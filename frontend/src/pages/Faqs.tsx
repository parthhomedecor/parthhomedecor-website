import { FaqSection, faqs } from "../components/FaqSection";
import { PageShell } from "../components/PageShell";
import { useDocumentMetadata } from "../hooks/useDocumentMetadata";

export default function FaqsPage() {
  useDocumentMetadata(
    "FAQs — Parth Home Decor",
    "Answers to common questions about Parth Home Decor products, installation and free site visits.",
  );

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: {
                "@type": "Answer",
                text: answer,
              },
            })),
          }),
        }}
      />
      <FaqSection />
    </PageShell>
  );
}
