import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, PenTool, Truck, ShieldCheck, Factory } from "lucide-react";
import { buildWhatsAppLink } from "../config/site";
import ProductVisual from "./ProductVisual";

const TRUST_POINTS = [
  { icon: PenTool, label: "Custom Designs" },
  { icon: Truck, label: "Pan India Delivery" },
  { icon: ShieldCheck, label: "Premium Finish" },
  { icon: Factory, label: "Direct Manufacturer" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24 px-4 md:px-8">
      {/* ambient glow backdrop */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-amber/10 blur-3xl" />
      <div className="absolute top-40 -right-32 w-96 h-96 rounded-full bg-teal/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="reveal-up inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-teal border border-teal/30 rounded-full px-3 py-1.5 mb-6">
            LED Signage · Manufactured in India
          </span>

          <h1 className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-paper mb-6">
            <span className="led-power-on inline-block">Make Your Business</span>{" "}
            <span
              className="led-power-on inline-block text-transparent bg-clip-text bg-gradient-to-r from-amber to-teal"
              style={{ animationDelay: "0.3s" }}
            >
              Impossible to Miss.
            </span>
          </h1>

          <p className="reveal-up text-paper-dim text-lg max-w-lg mb-8" style={{ animationDelay: "0.15s" }}>
            Premium LED signage and display solutions customized for your business — designed,
            manufactured and delivered by us, direct to your door.
          </p>

          <div className="reveal-up flex flex-wrap gap-4 mb-10" style={{ animationDelay: "0.25s" }}>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 bg-amber text-ink font-semibold px-6 py-3.5 rounded-full hover:brightness-110 transition-all glow-pulse"
            >
              Shop Products
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/custom-design"
              className="inline-flex items-center gap-2 border border-line text-paper font-semibold px-6 py-3.5 rounded-full hover:border-teal hover:text-teal transition-colors"
            >
              <MessageCircle size={18} />
              Get Custom Design
            </Link>
          </div>

          <div className="reveal-up flex flex-wrap gap-x-6 gap-y-3" style={{ animationDelay: "0.35s" }}>
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-paper-dim">
                <Icon size={16} className="text-amber" />
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="reveal-up edge-glow rounded-2xl bg-surface border border-line p-6 aspect-square" style={{ animationDelay: "0.1s" }}>
              <ProductVisual visual="slim" />
            </div>
            <div className="reveal-up edge-glow rounded-2xl bg-surface border border-line p-6 aspect-square mt-8" style={{ animationDelay: "0.2s" }}>
              <ProductVisual visual="lollipop" />
            </div>
            <div className="reveal-up edge-glow rounded-2xl bg-surface border border-line p-6 aspect-square" style={{ animationDelay: "0.3s" }}>
              <ProductVisual visual="frame" />
            </div>
            <div className="reveal-up edge-glow rounded-2xl bg-surface border border-line p-6 aspect-square mt-8" style={{ animationDelay: "0.4s" }}>
              <ProductVisual visual="custom" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
