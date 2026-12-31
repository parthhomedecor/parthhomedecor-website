import { LegalPage } from "../components/LegalPage";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="27 December 2026"
      intro="This Privacy Policy explains how Parth Home Decor (a unit of Parth Traders) collects and uses customer information for quotations, site visits, order fulfilment, and support."
      sections={[
        {
          title: "1. Information we collect",
          paragraphs: [
            "We may collect your Name, Phone Number, City, and project requirements when you submit a form, use the Cost Estimator, request a quotation, send a WhatsApp enquiry, or contact us for a site visit.",
          ],
        },
        {
          title: "2. How we use your information",
          bullets: [
            "To provide an indicative estimate or written quotation.",
            "To arrange and coordinate a showroom or site visit.",
            "To confirm product availability, measurements, pricing, and order requirements.",
            "To fulfil an order, arrange installation, respond to complaints, and provide customer support.",
            "To maintain basic records required for invoicing, tax, warranty, and lawful business purposes.",
          ],
        },
        {
          title: "3. Sharing and sale of data",
          paragraphs: [
            "We do not sell customer personal data to third parties. Information may be shared only with trusted service providers or professionals where reasonably necessary to fulfil a request, such as delivery or installation coordination, or when disclosure is required by law.",
          ],
        },
        {
          title: "4. WhatsApp and external services",
          paragraphs: [
            "When you choose to continue on WhatsApp or another external service, your information is handled by that service according to its own privacy terms. Please share only the information needed for your enquiry.",
          ],
        },
        {
          title: "4A. Future online payments",
          paragraphs: [
            "If online checkout or a payment gateway such as Razorpay is enabled later, the gateway will process payment details according to its own terms and security controls. We do not intend to store full card, bank, UPI, or payment-gateway credentials on this website.",
            "We may retain limited transaction references, payment status, invoice information, and customer details reasonably necessary for order fulfilment, tax records, refunds, dispute handling, and legal compliance.",
          ],
        },
        {
          title: "5. Data retention and security",
          paragraphs: [
            "We retain information only as long as reasonably necessary for quotations, order fulfilment, warranty support, dispute handling, tax and legal obligations. We use reasonable safeguards, but no internet transmission or storage system can be guaranteed as completely secure.",
          ],
        },
        {
          title: "6. Grievance and data deletion",
          paragraphs: [
            "For privacy questions, grievance requests, correction, or deletion of your information, email parthhomedecoretawah@gmail.com or call +91 7017237170. We may need to verify your identity and retain certain records where required by law or to complete a pending order.",
          ],
        },
      ]}
    />
  );
}
