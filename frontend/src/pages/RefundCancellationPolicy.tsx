import { LegalPage } from "../components/LegalPage";

export default function RefundCancellationPolicy() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      updated="31 December 2026"
      intro="This policy applies to showroom purchases, site visits, booking advances, custom materials, Modular Kitchens, Wardrobes, Hardware and installed projects handled by Parth Home Decor (a unit of Parth Traders)."
      sections={[
        {
          title: "1. Custom and made-to-order materials",
          paragraphs: [
            "Custom-sized or cut-to-order Wall Panels, UV Sheets, WPC, False Ceilings, Modular Kitchens, Wardrobes, Hardware and installed turnkey projects are non-returnable and non-refundable once material is cut, dispatched, or installation begins.",
            "Colour, batch, size, and finish are confirmed from physical samples at the showroom before order confirmation. A change requested after cutting, dispatch, or installation begins may incur additional cost.",
          ],
        },
        {
          title: "2. Site visits and booking advances",
          paragraphs: [
            "A free site visit is available within Etawah city. Outstation visits or project bookings may require an advance, as stated in the written quotation; where the project proceeds, that advance is adjusted against the final bill.",
            "Cancellation before material dispatch is governed by the written quotation or showroom invoice. Refund or adjustment takes account of material procurement, cutting, labour booking, transport, and other costs already incurred.",
            "An unopened, full-box standard-stock item in its original packaging may be considered for return after invoice review and inspection. Cut, installed, made-to-order, special-order, or damaged items are not eligible unless required by law or the issue is attributable to a confirmed showroom or transit error.",
          ],
        },
        {
          title: "3. Fixed-price shop products",
          paragraphs: [
            "Selective Lights, Wallpapers, UV Rolls, Hardware and Sample Kits are fixed-price shop products. They may be eligible for replacement or return only if unused, in original packaging, and reported within 48 hours of delivery.",
            "For transit damage, a continuous unboxing video must be provided from the unopened package through inspection. The video must show the package label, condition, and damaged item clearly.",
          ],
        },
        {
          title: "4. Replacement and inspection",
          paragraphs: [
            "Approved returns or replacements are subject to inspection and confirmation that the product has not been used, altered, cut, installed, or damaged by the customer.",
            "Original transport, installation, handling, and service charges are not refundable unless the return is caused by a confirmed showroom or transit error.",
          ],
        },
        {
          title: "5. Refund processing",
          paragraphs: [
            "Approved refunds are normally initiated within 7–10 working days after approval and completion of any required inspection. Refunds are made to the original payment mode where available, or by UPI or bank transfer after the customer confirms the required account details. Bank or payment-provider processing times may add to this period.",
          ],
        },
        {
          title: "6. Contact for cancellation or return",
          paragraphs: [
            "Contact parthhomedecoretawah@gmail.com or +91 7017237170 promptly with the invoice number, purchase date, product details, photographs, and unboxing video where applicable.",
          ],
        },
      ]}
    />
  );
}
