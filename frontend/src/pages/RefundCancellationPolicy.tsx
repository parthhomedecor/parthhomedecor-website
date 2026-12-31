import { LegalPage } from "../components/LegalPage";

export default function RefundCancellationPolicy() {
  return (
    <LegalPage
      title="Refund, Return & Cancellation Policy"
      updated="27 December 2026"
      intro="This policy applies to showroom purchases, site visits, booking advances, custom materials, and installed projects handled by Parth Home Decor (a unit of Parth Traders)."
      sections={[
        {
          title: "1. Custom and made-to-order materials",
          paragraphs: [
            "Custom-sized or cut-to-order Wall Panels, UV Sheets, WPC, False Ceilings, and installed turnkey projects are non-returnable and non-refundable once material is cut, dispatched, or installation begins.",
            "Colour, batch, size, and finish are confirmed from physical samples at the showroom before order confirmation. A change requested after cutting, dispatch, or installation begins may incur additional cost.",
          ],
        },
        {
          title: "2. Site visits and booking advances",
          paragraphs: [
            "Site-visit or booking advances are adjusted against the final invoice where the project proceeds. Cancellation before material dispatch is governed by the specific terms printed on the showroom invoice.",
            "Any refund or adjustment depends on material procurement, cutting, labour booking, transport, and other costs already incurred. The final decision is recorded on the showroom invoice or written quotation.",
          ],
        },
        {
          title: "3. Fixed-price shop products",
          paragraphs: [
            "Selective Lights, Wallpapers, UV Rolls, and Sample Kits are fixed-price shop products. They may be eligible for replacement or return only if unused, in original packaging, and reported within 48 hours of delivery.",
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
          title: "5. Contact for cancellation or return",
          paragraphs: [
            "Contact parthhomedecoretawah@gmail.com or +91 7017237170 promptly with the invoice number, purchase date, product details, photographs, and unboxing video where applicable.",
          ],
        },
      ]}
    />
  );
}
