import { Wand2, Sparkles, Truck, Factory, MousePointerClick, HeadphonesIcon } from "lucide-react";

const FEATURES = [
  { icon: Wand2, title: "Custom Made", desc: "Designed according to your business and branding." },
  { icon: Sparkles, title: "Premium Finish", desc: "Clean edges, bright illumination and professional appearance." },
  { icon: Truck, title: "Pan India Delivery", desc: "We deliver products across India." },
  { icon: Factory, title: "Direct Manufacturer", desc: "Get products directly from the manufacturer." },
  { icon: MousePointerClick, title: "Easy Ordering", desc: "Order online or contact us on WhatsApp." },
  { icon: HeadphonesIcon, title: "After-Sales Support", desc: "Dedicated assistance for your order." },
];

export default function WhyChooseUs() {
  return (
    <section className="px-4 md:px-8 py-16 md:py-24 bg-surface/40 border-y border-line">
      <div className="max-w-7xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-widest text-teal">Why Lumenkraft</span>
        <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2 mb-12 max-w-xl">
          The details that make a board look premium.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line rounded-2xl overflow-hidden border border-line">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-ink p-7 hover:bg-surface-raised transition-colors">
              <Icon size={22} className="text-amber mb-4" />
              <h3 className="font-display font-semibold text-paper mb-1.5">{title}</h3>
              <p className="text-sm text-paper-dim leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
