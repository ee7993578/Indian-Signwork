import { useParams } from "react-router-dom";
import { siteConfig } from "../config/site";

const POLICIES = {
  shipping: {
    title: "Shipping Policy",
    body: [
      `We deliver Pan India through trusted courier partners, with tracking provided on every order.`,
      `Standard (non-customized) boards are processed within ${siteConfig.shipping.standardProductionDays} before dispatch.`,
      `Fully customized boards (custom size, shape or design) take ${siteConfig.shipping.customProductionDays} to manufacture before dispatch, since production begins only after your design preview is approved.`,
      `Delivery time after dispatch depends on your location and courier serviceability, typically shown at checkout.`,
    ],
  },
  returns: {
    title: "Return Policy",
    body: [
      `Because most boards are custom-made with your business name and logo, we're unable to accept returns for buyer's remorse once production has started.`,
      `If a product arrives damaged or defective, share unboxing photos within 48 hours of delivery via WhatsApp or email and we'll arrange a free replacement or repair.`,
      `Standard, non-customized products may be eligible for exchange within 7 days of delivery if unused and in original packaging — contact us to check eligibility.`,
    ],
  },
  warranty: {
    title: "Warranty",
    body: [
      `Every board comes with a ${siteConfig.warranty.years} year warranty covering ${siteConfig.warranty.covers}.`,
      `The warranty does not cover physical damage from misuse, incorrect installation, or exposure beyond the product's rated conditions.`,
      `To make a warranty claim, contact us with your order details and a description or photo of the issue.`,
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      `We collect the information you provide when placing an order or enquiry — name, contact details, address and any files you upload (like a logo) — solely to process your order and communicate with you about it.`,
      `We do not sell your personal information to third parties.`,
      `Payment details are handled directly by our payment gateway partner and are not stored on our servers.`,
    ],
  },
  terms: {
    title: "Terms & Conditions",
    body: [
      `By placing an order, you confirm the details you've provided (business name, logo, requirements) are accurate and that you have the rights to any logo or artwork you upload.`,
      `Prices listed are in Indian Rupees and may be updated without prior notice; the price at the time of order confirmation applies.`,
      `Custom orders begin production only after design preview approval — please review your preview carefully before approving.`,
    ],
  },
};

export default function Policy() {
  const { slug } = useParams();
  const policy = POLICIES[slug];

  if (!policy) {
    return <div className="pt-40 pb-24 text-center text-paper-dim">Page not found.</div>;
  }

  return (
    <div className="pt-28 md:pt-36 px-4 md:px-8 pb-24 max-w-2xl mx-auto">
      <h1 className="font-display font-semibold text-3xl text-paper mb-8">{policy.title}</h1>
      <div className="flex flex-col gap-4">
        {policy.body.map((p, i) => (
          <p key={i} className="text-paper-dim leading-relaxed">{p}</p>
        ))}
      </div>
      <p className="text-xs text-paper-dim font-mono mt-10 border-t border-line pt-4">
        This is placeholder policy content — have it reviewed before publishing live.
      </p>
    </div>
  );
}
