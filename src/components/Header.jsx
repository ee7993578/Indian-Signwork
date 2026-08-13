import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, MessageCircle, Phone, ShoppingCart, Zap } from "lucide-react";
import { siteConfig, buildWhatsAppLink, buildCallLink } from "../config/site";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Custom Design", to: "/custom-design" },
  { label: "Gallery", to: "/gallery" },
  { label: "How It Works", to: "/#how-it-works" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, setIsOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-ink/95 backdrop-blur-md border-line py-2"
          : "bg-ink/70 backdrop-blur-sm border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-md bg-gradient-to-br from-amber to-teal flex items-center justify-center shrink-0">
            <Zap size={18} className="text-ink" strokeWidth={2.5} />
          </span>
          <span className="font-display font-semibold text-lg tracking-tight text-paper">
            {siteConfig.brandName}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-amber" : "text-paper-dim hover:text-paper"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-paper-dim hover:text-teal transition-colors"
          >
            <MessageCircle size={17} />
            WhatsApp
          </a>
          <a
            href={buildCallLink()}
            className="flex items-center gap-2 text-sm font-medium text-paper-dim hover:text-amber transition-colors"
          >
            <Phone size={17} />
            Call
          </a>
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open cart"
            className="relative w-10 h-10 rounded-full border border-line flex items-center justify-center hover:border-amber transition-colors"
          >
            <ShoppingCart size={17} className="text-paper" />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-signal text-white text-[10px] font-semibold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open cart"
            className="relative w-9 h-9 rounded-full border border-line flex items-center justify-center"
          >
            <ShoppingCart size={16} className="text-paper" />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-signal text-white text-[9px] font-semibold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="w-9 h-9 flex items-center justify-center text-paper"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mt-4 mx-4 rounded-2xl border border-line bg-surface p-5 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `py-2.5 text-sm font-medium border-b border-line/60 last:border-none ${
                  isActive ? "text-amber" : "text-paper-dim"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="flex gap-3 mt-4">
            <a
              href={buildWhatsAppLink()}
              className="flex-1 flex items-center justify-center gap-2 rounded-full bg-teal text-ink text-sm font-semibold py-2.5"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a
              href={buildCallLink()}
              className="flex-1 flex items-center justify-center gap-2 rounded-full border border-line text-paper text-sm font-semibold py-2.5"
            >
              <Phone size={16} /> Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
