import { LegalPage } from "../components/LegalPage";

export default function TermsAndConditions() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="31 December 2026"
      intro="These Terms & Conditions apply to enquiries, showroom visits, promotional offers, online estimates, reference materials, and purchases relating to Parth Home Decor, a unit of Parth Traders."
      sections={[
        {
          title: "1. Business and acceptance",
          paragraphs: [
            "Parth Home Decor is a unit of Parth Traders, located at Near Bharthana Chauraha, NH-19 Service Road, Near Sai Cold Store, Etawah, Uttar Pradesh - 206001.",
            "By using this website, submitting an enquiry, requesting an estimate, visiting the showroom, or placing an order, you accept these Terms & Conditions. If you do not accept them, please do not use the website or proceed with an order.",
          ],
        },
        {
          title: "2. Promotional and indicative pricing",
          paragraphs: [
            "All prices, promotional offers, starting rates, limited-time offers (including any ₹49/sq.ft* offer), and online Cost Estimator outputs are strictly indicative or promotional. They are not a binding quotation or a promise of availability.",
            "Eligibility, minimum area, panel thickness or grade, framing and base preparation, wastage, accessories, transport, installation charges, applicable GST, and other terms are explained at the showroom and finalised only in a written quotation after physical site measurement.",
          ],
          bullets: [
            "A displayed rate does not guarantee that every product, colour, thickness, size, or service is eligible for that rate.",
            "Site dimensions, layout, access, substrate condition, and measurement can materially change the final price.",
            "No order is confirmed until the customer has accepted a written quotation or showroom invoice and the required advance has been received.",
          ],
        },
        {
          title: "3. Reference photos, colours and digital catalogues",
          paragraphs: [
            "Gallery images, reference photographs, 3D visuals, digital catalogues, and room mock-ups are illustrative design references only. They do not represent a guaranteed final appearance or exact installation.",
            "Actual colour, grain, sheen, texture, dimensions, lighting response, and batch characteristics may vary because of screen settings, manufacturing batches, material availability, and on-site conditions. Customers must verify the selected physical sample at the showroom before confirming an order.",
          ],
        },
        {
          title: "4. Installation and site conditions",
          paragraphs: [
            "Estimated completion timelines, including 1–3 day estimates, are subject to site readiness, wall flatness, electrical readiness, access, material availability, and the absence of active structural dampness or leakage.",
            "Civil work, electrical work, framing, dismantling, waterproofing, levelling, additional substrate preparation, and other extra work are chargeable separately unless expressly included in the final written quotation.",
          ],
        },
        {
          title: "5. Warranty and limitation of liability",
          paragraphs: [
            "Any product or installation warranty applies strictly as stated on the final tax invoice and written quotation. Warranty terms may vary by product and manufacturer.",
            "The manufacturer's material warranty and any showroom installation/workmanship warranty are separate. Each applies only to the product or work and period expressly stated in the written quotation or tax invoice; no installation warranty is implied where none is stated.",
            "Warranty does not cover damage from misuse, physical impact, normal wear, external water seepage or structural leakage, unauthorised alteration, improper cleaning, or work performed by third parties.",
            "To the maximum extent permitted by law, Parth Home Decor is not liable for indirect or consequential loss arising from delays, site conditions, or decisions based on indicative estimates. Nothing in these Terms excludes liability that cannot legally be excluded.",
          ],
        },
        {
          title: "6. Intellectual property and takedown",
          paragraphs: [
            "Original brand assets, logos, text, showroom photography, and website content belong exclusively to Parth Home Decor (Parth Traders). Unauthorized copying, reproduction, or commercial misuse is prohibited.",
            "Some design-inspiration images may belong to third-party owners. If you own a third-party image shown here and want credit or immediate removal, email parthhomedecoretawah@gmail.com. We will promptly review and act on valid requests.",
          ],
        },
        {
          title: "7. Governing law and jurisdiction",
          paragraphs: [
            "These Terms are governed by the laws of India. Any dispute is subject to the exclusive jurisdiction of the competent courts in Etawah, Uttar Pradesh.",
          ],
        },
        {
          title: "8. Future online shop and payment gateways",
          paragraphs: [
            "If an online shop, checkout, or payment gateway is enabled in the future, orders will remain subject to these Terms, the applicable invoice, and the then-current payment and cancellation terms.",
            "Third-party payment gateways may collect and process payment information according to their own privacy and security terms. Parth Home Decor does not intend to store full card, bank, or payment-gateway credentials on this website.",
            "A payment confirmation or gateway transaction reference does not by itself make a custom material or installation order binding. The order becomes confirmed only after the required advance is received and the final written quotation or tax invoice is accepted.",
          ],
        },
        {
          title: "9. Payment milestones, box quantities and wastage",
          paragraphs: [
            "Payment milestones and due dates are those set out in the accepted written quotation or tax invoice. Work and dispatch may be scheduled against the agreed payments.",
            "Where a product is supplied in full-box quantities, billing is based on the box quantity required for the project. Standard cutting allowance and wastage are included or itemised as stated in the written quotation; unused cut pieces are not treated as unopened saleable boxes.",
          ],
        },
        {
          title: "10. Site readiness, storage and handover",
          paragraphs: [
            "The customer is responsible for agreed site readiness, access, electrical and civil coordination, and a safe, dry place for delivered materials. Delays caused by an unready site, restricted access, or customer-requested storage may change the schedule and may incur handling or storage costs only where disclosed and agreed in writing.",
            "At handover, the customer or authorised representative should inspect the completed work and record acceptance or any visible snag in writing. Any agreed snag will be scheduled for resolution; handover sign-off does not limit rights that cannot legally be waived.",
          ],
        },
        {
          title: "11. Force majeure",
          paragraphs: [
            "Neither party is responsible for delay caused by events reasonably beyond its control, including natural disasters, severe weather, government restrictions, transport interruption, or material-supply disruption. The affected party will notify the other and the schedule will be reasonably extended; payments for completed work and delivered materials remain due.",
          ],
        },
      ]}
    />
  );
}
