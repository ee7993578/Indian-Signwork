import { Factory, PenTool, Truck, HeadphonesIcon } from "lucide-react";
import { siteConfig } from "../config/site";

export default function About() {
  return (
    <div className="pt-28 md:pt-36 px-4 md:px-8 pb-24 max-w-4xl mx-auto">
      <span className="text-xs font-mono uppercase tracking-widest text-amber">About Us</span>
      <h1 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2 mb-6">
        We build signage that businesses are proud to put their name on.
      </h1>
      <p className="text-paper-dim leading-relaxed mb-4">
        {siteConfig.brandName} designs and manufactures LED signage for small and growing businesses
        across India — restaurants, cafes, salons, clinics, hotels, shops and offices that want to
        look as good on the street as they do inside.
      </p>
      <p className="text-paper-dim leading-relaxed mb-6">
        Every board is made to order: your business name, your logo, your dimensions. We handle
        design, manufacturing and delivery in-house, so there's one team to talk to from the first
        message to the day your sign goes up.
      </p>

      <div className="rounded-2xl border border-line bg-surface p-6 mb-12">
        <p className="text-xs text-paper-dim uppercase tracking-wide mb-2">Run by</p>
        <p className="text-paper font-medium">{siteConfig.owners.join(" & ")}</p>
        <p className="text-sm text-paper-dim mt-1">{siteConfig.contact.address}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {[
          { icon: PenTool, title: "Designed with you", desc: "Every board starts with your logo and business details, previewed before we manufacture." },
          { icon: Factory, title: "Made in-house", desc: "We manufacture directly, so quality and pricing stay in our control, not a middleman's." },
          { icon: Truck, title: "Delivered Pan India", desc: "Tracked shipping to businesses across the country, from metros to smaller towns." },
          { icon: HeadphonesIcon, title: "Supported after the sale", desc: "Questions about installation or your warranty? We're a message away." },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl border border-line bg-surface p-6">
            <Icon size={20} className="text-amber mb-3" />
            <h3 className="font-display font-semibold text-paper mb-1.5">{title}</h3>
            <p className="text-sm text-paper-dim leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
