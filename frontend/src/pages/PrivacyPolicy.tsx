import { LegalPage } from "../components/LegalPage";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="31 December 2026"
      intro="This Privacy Policy explains how Parth Home Decor (a unit of Parth Traders) collects and uses customer information for quotations, site visits, order fulfilment, and support."
      sections={[
        {
          title: "1. Information we collect",
          paragraphs: [
            "We may collect your name, phone number, city or site address, project requirements, and information you provide when you submit a form, use the quotation builder, request a quotation, send a WhatsApp inquiry, or contact us for a site visit.",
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
          title: "4. WhatsApp, Google Maps and browser storage",
          paragraphs: [
            "When you choose WhatsApp or another external service, information is handled under that service's own privacy terms. Embedded Google Maps may process technical information, such as your IP address and device data, and may use cookies under Google's policies.",
            "The site uses browser storage to remember shortlisted design samples. You can clear this storage in your browser; disabling it may prevent the shortlist from being saved.",
            "For the current browsing session, the site may store a short source label from campaign parameters or your referrer and add it to a WhatsApp inquiry message to help attribute the lead.",
          ],
        },
        {
          title: "5. Billing, GST and future online payments",
          paragraphs: [
            "The showroom address is Near Bharthana Chauraha, NH-19 Service Road, Near Sai Cold Store, Etawah, Uttar Pradesh - 206001. Where GST billing is requested, the billing name, address and GST details provided for the transaction may be used to prepare tax invoices and meet statutory requirements.",
            "If online checkout or a payment gateway such as Razorpay is enabled, the gateway will process payment details under its own terms and security controls. We do not intend to store full card, bank, UPI, or payment-gateway credentials on this website.",
            "Limited transaction references, payment status, invoice information, and customer details may be retained as reasonably necessary for order fulfilment, tax records, refunds, dispute handling, and legal compliance.",
          ],
        },
        {
          title: "6. Data retention, security and project portfolio",
          paragraphs: [
            "We retain information only as long as reasonably necessary for quotations, order fulfilment, warranty support, dispute handling, tax and legal obligations. We use reasonable safeguards, but no internet transmission or storage system can be guaranteed as completely secure.",
            "Project photographs or videos will be used for our portfolio or promotional material only with the customer's consent. You may opt out by telling us before or during the project; this will not affect the service provided.",
          ],
        },
        {
          title: "7. Your choices, grievance and data requests",
          paragraphs: [
            "You may request access to, correction of, or deletion of information by contacting us. We may verify your identity and retain records required by law or needed to complete an order, warranty, tax, or dispute process.",
          ],
        },
      ]}
    />
  );
}
