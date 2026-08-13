// ─────────────────────────────────────────────────────────────
// SITE CONFIG — edit real business details here. Nothing else
// in the codebase should hardcode phone numbers, brand name, etc.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  brandName: "INDIAN SIGNWORK",
  brandTagline: "Signage that gets noticed.",
  legalName: "Indian Signwork",
  founded: 2021,

  owners: ["Mohd Mustaqeem", "Mohd Mushtahid"],

  contact: {
    phone: "+91 78304 02482",
    phoneRaw: "917830402482",
    whatsapp: "917830402482",
    email: "orders@indiansignwork.in", // TODO: replace with real email if different
    address: "Jadaupur, Bareilly, Uttar Pradesh, India",
    // TODO: paste your Google Maps share link here once you send it,
    // e.g. "https://maps.app.goo.gl/xxxxxxx"
    mapsLink: "",
    hours: "Mon–Sat, 10:00 AM – 7:00 PM IST",
  },

  social: {
    instagram: "https://instagram.com/indiansignwork", // TODO: replace with your real handle
  },

  // Stats shown in Trust section — clearly marked placeholders.
  // Replace with real, verified numbers before launch.
  stats: {
    designsDelivered: "500+", // PLACEHOLDER
    boardsManufactured: "1000+", // PLACEHOLDER
    deliveryReach: "Pan India",
    customizable: "100%",
  },

  shipping: {
    standardProductionDays: "3–5 working days", // PLACEHOLDER — confirm before launch
    customProductionDays: "6–9 working days", // PLACEHOLDER — confirm before launch
  },

  warranty: {
    years: 1, // PLACEHOLDER — confirm actual warranty terms
    covers: "LED driver and illumination defects under normal use",
  },
};

export function buildWhatsAppLink({ productName, size, quantity, note } = {}) {
  let message = "Hello, I'd like to place an order.";
  if (productName) {
    message = `Hello, I am interested in ${productName}.`;
    if (size) message += ` Size: ${size}.`;
    if (quantity) message += ` Quantity: ${quantity}.`;
    message += " I want to customize it for my business.";
  }
  if (note) message += ` ${note}`;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encoded}`;
}

export function buildCallLink() {
  return `tel:${siteConfig.contact.phoneRaw}`;
}
