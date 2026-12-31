import { FaqSection } from "../components/FaqSection";
import { PageShell } from "../components/PageShell";
import { useDocumentMetadata } from "../hooks/useDocumentMetadata";

export default function FaqsPage() {
  useDocumentMetadata(
    "FAQs — Parth Home Decor",
    "Answers to common questions about Parth Home Decor products, installation and free site visits.",
  );

  return (
    <PageShell>
      <FaqSection />
    </PageShell>
  );
}
