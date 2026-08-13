import { Play } from "lucide-react";
import { siteConfig } from "../config/site";
import {
  UtensilsCrossed,
  Coffee,
  Scissors,
  Stethoscope,
  Hotel,
  Store,
  ShoppingBag,
  Building2,
  GraduationCap,
} from "lucide-react";

export function VideoSection() {
  return (
    <section className="px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-teal">Watch</span>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
            See our products in action.
          </h2>
        </div>

        <div className="relative aspect-video rounded-3xl overflow-hidden border border-line bg-gradient-to-br from-surface via-surface-raised to-ink flex items-center justify-center group cursor-pointer">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,var(--color-amber),transparent_50%)]" />
          <button
            aria-label="Play product showcase video"
            className="relative w-20 h-20 rounded-full bg-paper/95 flex items-center justify-center group-hover:scale-105 transition-transform"
          >
            <Play size={28} className="text-ink translate-x-0.5" fill="currentColor" />
          </button>
          <span className="absolute bottom-6 left-6 text-xs text-paper-dim font-mono">
            Placeholder — embed real product/installation footage here
          </span>
        </div>
      </div>
    </section>
  );
}

const USE_CASES = [
  { icon: UtensilsCrossed, label: "Restaurant" },
  { icon: Coffee, label: "Cafe" },
  { icon: Scissors, label: "Salon" },
  { icon: Stethoscope, label: "Clinic" },
  { icon: Hotel, label: "Hotel" },
  { icon: Store, label: "Retail Shop" },
  { icon: ShoppingBag, label: "Boutique" },
  { icon: Building2, label: "Office" },
  { icon: GraduationCap, label: "Coaching Center" },
];

export function UseCases() {
  return (
    <section className="px-4 md:px-8 py-16 md:py-24 bg-surface/40 border-y border-line">
      <div className="max-w-6xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-widest text-amber">Use Cases</span>
        <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2 mb-12">
          Perfect for every business.
        </h2>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
          {USE_CASES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="aspect-square rounded-2xl border border-line bg-ink flex flex-col items-center justify-center gap-2.5 hover:border-amber transition-colors"
            >
              <Icon size={22} className="text-amber" />
              <span className="text-xs font-medium text-paper text-center px-2">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustStats() {
  const stats = [
    { value: siteConfig.stats.designsDelivered, label: "Designs Delivered" },
    { value: siteConfig.stats.boardsManufactured, label: "Boards Manufactured" },
    { value: siteConfig.stats.deliveryReach, label: "Delivery Reach" },
    { value: siteConfig.stats.customizable, label: "Customizable" },
  ];

  return (
    <section className="px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-teal">Trust</span>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
            Why businesses choose us.
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {stats.map((s) => (
            <div key={s.label} className="text-center rounded-2xl border border-line bg-surface py-8 px-4">
              <div className="font-display font-semibold text-3xl md:text-4xl text-amber mb-1">{s.value}</div>
              <div className="text-xs text-paper-dim uppercase tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          {[
            "Custom manufacturing for every order",
            "Quality acrylic and aluminium materials",
            "Bright, even LED illumination",
            "Professional edge-finished panels",
            "Secure, damage-resistant packaging",
            "Pan India delivery with tracking",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2.5 text-paper-dim border border-line rounded-xl px-4 py-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber shrink-0" />
              {item}
            </div>
          ))}
        </div>
        <p className="text-xs text-paper-dim mt-4 font-mono">
          * Stats above are placeholder figures configured in src/config/site.js — replace with real, verified numbers before launch.
        </p>
      </div>
    </section>
  );
}
