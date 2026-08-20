// Structured product catalog. In production this would be fetched from
// an admin-managed API — the UI never hardcodes product info directly.

import ultraSlimBlack from "../assets/products/ultra-slim-black.jpg";
import ultraSlimWhite from "../assets/products/ultra-slim-white.jpg";
import ultraSlimBig from "../assets/products/ultra-slim-big.jpg";
import flangeCafe from "../assets/products/flange-cafe.jpg";
import flangeSaloon from "../assets/products/flange-saloon.jpg";
import flangeClinic from "../assets/products/flange-clinic.jpg";
import flangeClinicHindi from "../assets/products/flange-clinic-hindi.jpg";
import flangeMedical from "../assets/products/flange-medical.jpg";
import flangeNonVeg from "../assets/products/flange-nonveg.jpg";
import photoFrameTabletop from "../assets/products/photo-frame-tabletop.jpg";
import photoFrameWall from "../assets/products/photo-frame-wall.jpg";

export const categories = [
  {
    id: "ultra-slim",
    name: "Ultra Slim LED Boards",
    tagline: "Slim, bright and elegant illuminated boards for shops, offices and businesses.",
    visual: "slim",
    image: ultraSlimBlack,
  },
  {
    id: "lollipop",
    name: "Lollipop Flange Boards",
    tagline: "Double-sided illuminated signage designed to make your business visible from the street.",
    visual: "lollipop",
    image: flangeCafe,
  },
  {
    id: "photo-frame",
    name: "LED Photo Frames",
    tagline: "Premium illuminated photo and promotional display frames.",
    visual: "frame",
    image: photoFrameTabletop,
  },
  {
    id: "custom",
    name: "Custom LED Signage",
    tagline: "Have a different requirement? We create completely customized signage.",
    visual: "custom",
    image: photoFrameWall,
  },
];

export const products = [
  {
    id: "p1",
    name: "A4 Ultra Slim LED Board",
    slug: "a4-ultra-slim-led-board",
    category: "ultra-slim",
    visual: "slim",
    images: [ultraSlimWhite, ultraSlimBlack, ultraSlimBig],
    description:
      "An edge-lit acrylic board with even, glare-free illumination — built for shopfronts, reception desks and counters that need to stand out without looking loud.",
    price: 999,
    compareAtPrice: 1399,
    sizes: ["A4", "A3", "Custom"],
    shapes: [],
    features: ["Edge-lit uniform glow", "5mm acrylic panel", "Low power consumption", "Wall or stand mount"],
    customizable: true,
    stock: 42,
    rating: 4.7,
    reviewCount: 128,
    badge: "BEST SELLER",
    warranty: "1 year on LED driver",
    shippingTime: "3–5 working days",
    includedItems: ["LED board", "Power adapter", "Mounting kit", "User guide"],
  },
  {
    id: "p2",
    name: "A3 Ultra Slim LED Board",
    slug: "a3-ultra-slim-led-board",
    category: "ultra-slim",
    visual: "slim",
    images: [ultraSlimBig, ultraSlimBlack, ultraSlimWhite],
    description:
      "The larger sibling of our A4 board — more surface area for logos and menus, same paper-thin profile and bright, even light.",
    price: 1499,
    compareAtPrice: 1899,
    sizes: ["A3", "A2", "Custom"],
    shapes: [],
    features: ["Edge-lit uniform glow", "6mm acrylic panel", "Low power consumption", "Wall or stand mount"],
    customizable: true,
    stock: 30,
    rating: 4.6,
    reviewCount: 74,
    badge: null,
    warranty: "1 year on LED driver",
    shippingTime: "3–5 working days",
    includedItems: ["LED board", "Power adapter", "Mounting kit", "User guide"],
  },
  {
    id: "p3",
    name: "LED Lollipop Flange Board",
    slug: "led-lollipop-flange-board",
    category: "lollipop",
    visual: "lollipop",
    images: [flangeCafe, flangeSaloon, flangeNonVeg, flangeMedical, flangeClinic, flangeClinicHindi],
    description:
      "A double-sided, illuminated flange sign built to catch attention from both directions of the street — the format street-facing shops rely on most.",
    price: 999,
    compareAtPrice: 1299,
    sizes: ["Small (12\")", "Medium (16\")", "Large (20\")"],
    shapes: ["Round", "Square"],
    features: ["Double-sided illumination", "Weather-resistant casing", "Street-facing visibility", "Durable wall bracket"],
    customizable: true,
    stock: 25,
    rating: 4.8,
    reviewCount: 96,
    badge: "POPULAR",
    warranty: "1 year on LED driver",
    shippingTime: "6–9 working days (custom)",
    includedItems: ["Lollipop board", "Wall flange bracket", "Power adapter", "Fixing kit"],
  },
  {
    id: "p4",
    name: "LED Photo Frame",
    slug: "led-photo-frame",
    category: "photo-frame",
    visual: "frame",
    images: [photoFrameTabletop, photoFrameWall],
    description:
      "A backlit display frame that makes photos, menus and promotions look premium — ideal for waiting areas, counters and window displays.",
    price: 899,
    compareAtPrice: 1199,
    sizes: ["A4", "A3", "Custom"],
    shapes: [],
    features: ["Backlit even glow", "Slim aluminium frame", "Easy insert swap", "Tabletop or wall mount"],
    customizable: true,
    stock: 55,
    rating: 4.5,
    reviewCount: 61,
    badge: null,
    warranty: "1 year on LED driver",
    shippingTime: "3–5 working days",
    includedItems: ["LED photo frame", "Power adapter", "Mounting kit"],
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categoryId) {
  return products.filter((p) => p.category === categoryId);
}

export const businessTypes = [
  "Restaurant",
  "Cafe",
  "Salon",
  "Clinic",
  "Hotel",
  "Shop",
  "Office",
  "Other",
];

// Testimonials — placeholder data clearly marked for replacement with
// real, verified customer reviews before launch.
export const testimonials = [
  {
    id: "t1",
    name: "PLACEHOLDER — Customer Name",
    business: "PLACEHOLDER — Business Name",
    city: "PLACEHOLDER — City",
    rating: 5,
    review:
      "PLACEHOLDER REVIEW — replace with a real, verified customer quote before this goes live.",
  },
  {
    id: "t2",
    name: "PLACEHOLDER — Customer Name",
    business: "PLACEHOLDER — Business Name",
    city: "PLACEHOLDER — City",
    rating: 5,
    review:
      "PLACEHOLDER REVIEW — replace with a real, verified customer quote before this goes live.",
  },
  {
    id: "t3",
    name: "PLACEHOLDER — Customer Name",
    business: "PLACEHOLDER — Business Name",
    city: "PLACEHOLDER — City",
    rating: 4,
    review:
      "PLACEHOLDER REVIEW — replace with a real, verified customer quote before this goes live.",
  },
];

export const faqs = [
  {
    q: "Is the board customizable?",
    a: "Yes — your business name, logo and layout can all be customized. Upload your logo on the product page and our team prepares a design preview before manufacturing.",
  },
  {
    q: "Do you deliver across India?",
    a: "Yes, we deliver Pan India through trusted courier partners with tracking on every order.",
  },
  {
    q: "Can I order a custom size?",
    a: "Yes. Select \"Custom\" on the product page and share your required dimensions in the design brief.",
  },
  {
    q: "Can I see the design before manufacturing?",
    a: "Yes — every customized order includes a digital design preview. Manufacturing begins only after you approve it.",
  },
  {
    q: "What comes with the LED board?",
    a: "Each order includes the LED board, a power adapter, a mounting kit and a quick-start guide. Exact contents are listed on each product page.",
  },
  {
    q: "How long does manufacturing take?",
    a: "Standard boards ship in 3–5 working days. Fully custom sizes or shapes take 6–9 working days. Exact timelines are shown at checkout.",
  },
  {
    q: "Do you provide warranty?",
    a: "Yes — a 1 year warranty covers the LED driver and illumination defects under normal use. Physical damage from misuse or installation error is not covered.",
  },
  {
    q: "What happens if the product is damaged during shipping?",
    a: "Share unboxing photos within 48 hours of delivery on WhatsApp or email and we'll arrange a free replacement or repair, no questions asked.",
  },
];
