# Lumenkraft — Premium LED Signage E-Commerce Website

A production-ready React storefront for an Indian LED signage brand — built with
React, Vite, Tailwind CSS and lucide-react.

## Quick start

```bash
npm install
npm run dev       # local development, http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Before you go live — edit these first

1. **`src/config/site.js`** — the single source of truth for:
   - Brand name / tagline
   - Phone number, WhatsApp number, email, address, business hours
   - Instagram link
   - Trust-section stats (currently placeholder — replace with real numbers)
   - Shipping timelines and warranty terms

2. **`src/data/products.js`** — all product data (name, price, images, sizes,
   shapes, features, stock, etc). Currently 4 seed products matching the brief
   (A4/A3 Ultra Slim Board, Lollipop Flange Board, Photo Frame). Add more by
   appending objects with the same shape — every page reads from this file, so
   nothing is hardcoded in the UI.
   - `testimonials` and `faqs` also live here. Testimonials are clearly
     marked placeholders — replace with real, verified customer reviews
     before launch.

3. **Product photography** — every product currently uses an original SVG
   illustration (`src/components/ProductVisual.jsx`) instead of stock/AI
   photos, to avoid any copyright risk and keep things swappable. Replace
   with real photos by adding an `images: []` array to each product and
   swapping `<ProductVisual>` for an `<img>`/carousel once you have real
   shoots (front, side, LED on/off, installed, close-up, packaging — matches
   the gallery labels already wired up on the product page).

4. **Payment gateway & backend** — the checkout page is a complete UI
   (delivery form, UPI/Card/Net Banking selector, order summary) but does
   NOT call a real payment gateway — that must be wired up server-side
   (Razorpay/Stripe/etc.), since secret keys must never live in frontend
   code. `handlePlaceOrder` in `src/pages/Checkout.jsx` is the place to POST
   to your backend once it exists.

5. **Policies** — `src/pages/Policy.jsx` has starter shipping/returns/
   warranty/privacy/terms copy. Have it reviewed before publishing.

## Architecture notes

- **Cart** — React Context (`src/context/CartContext.jsx`), in-memory. Add
  localStorage sync yourself if you want the cart to survive a page reload.
- **Routing** — react-router-dom, all routes declared in `src/App.jsx`.
- **WhatsApp deep-links** — built centrally via `buildWhatsAppLink()` in
  `src/config/site.js`, so every "Order on WhatsApp" button across the site
  auto-fills product name, size and quantity into the message.
- **Admin-ready structure** — all products/content live in
  `src/data/products.js` and `src/config/site.js` rather than scattered
  through components, so wiring this up to a real CMS/admin API later mainly
  means swapping those two files for API calls.

## Design system

- Brand: Lumenkraft — dark, industrial base (#0A0C0F) with a dual LED accent
  system: warm amber (#FFB020, warm-white LED) and cool teal (#4FE0D6,
  cool-white LED), echoing the two light temperatures real LED signage ships in.
- Type: Space Grotesk for headings, Inter for body copy, IBM Plex Mono for
  prices/specs/labels.
- Signature element: the "edge-glow" card border (.edge-glow in
  src/index.css) and the LED power-on flicker animation on the hero headline.
