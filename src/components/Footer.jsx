import { Link } from "react-router-dom";
import { Phone, MessageCircle, Mail, MapPin, Zap, AtSign } from "lucide-react";
import { siteConfig, buildWhatsAppLink, buildCallLink } from "../config/site";

export function FinalCTA() {
  return (
    <section className="px-4 md:px-8 py-16 md:py-20">
      <div className="max-w-5xl mx-auto rounded-3xl border border-amber/30 bg-gradient-to-br from-surface to-surface-raised p-10 md:p-16 text-center relative overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-amber/15 blur-3xl" />
        <div className="relative">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mb-4">
            Let's Create Something That Gets You Noticed.
          </h2>
          <p className="text-paper-dim mb-8 max-w-md mx-auto">
            Tell us about your business and we'll get back with a free design preview.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="bg-amber text-ink font-semibold px-6 py-3.5 rounded-full hover:brightness-110 transition-all">
              Send Enquiry
            </Link>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-line text-paper font-semibold px-6 py-3.5 rounded-full hover:border-teal hover:text-teal transition-colors"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const FOOTER_COLUMNS = [
  {
    title: "Products",
    links: [
      { label: "Ultra Slim LED Board", to: "/products?category=ultra-slim" },
      { label: "Lollipop Flange Board", to: "/products?category=lollipop" },
      { label: "LED Photo Frame", to: "/products?category=photo-frame" },
      { label: "Custom Signage", to: "/custom-design" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Gallery", to: "/gallery" },
      { label: "How It Works", to: "/#how-it-works" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping Policy", to: "/policies/shipping" },
      { label: "Return Policy", to: "/policies/returns" },
      { label: "Warranty", to: "/policies/warranty" },
      { label: "Privacy Policy", to: "/policies/privacy" },
      { label: "Terms & Conditions", to: "/policies/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line px-4 md:px-8 pt-16 pb-28 md:pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-md bg-gradient-to-br from-amber to-teal flex items-center justify-center">
                <Zap size={16} className="text-ink" strokeWidth={2.5} />
              </span>
              <span className="font-display font-semibold text-paper">{siteConfig.brandName}</span>
            </Link>
            <p className="text-sm text-paper-dim leading-relaxed max-w-xs mb-5">
              Premium LED signage and display solutions, designed and manufactured in India — delivered Pan India.
            </p>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-paper-dim hover:text-amber transition-colors"
            >
              <AtSign size={16} /> Follow on Instagram
            </a>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm text-paper mb-4">{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-paper-dim hover:text-amber transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display font-semibold text-sm text-paper mb-4">Contact</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-paper-dim">
              <li className="flex items-start gap-2">
                <Phone size={14} className="mt-0.5 shrink-0" />
                <a href={buildCallLink()} className="hover:text-amber transition-colors">{siteConfig.contact.phone}</a>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle size={14} className="mt-0.5 shrink-0" />
                <a href={buildWhatsAppLink()} className="hover:text-amber transition-colors">WhatsApp Us</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={14} className="mt-0.5 shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-amber transition-colors">{siteConfig.contact.email}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-paper-dim">
          <span>© {new Date().getFullYear()} {siteConfig.legalName}. All Rights Reserved.</span>
          <span className="font-mono">Made for businesses that want to be seen.</span>
        </div>
      </div>
    </footer>
  );
}
