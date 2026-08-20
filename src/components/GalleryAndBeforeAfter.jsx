import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import flangeNonVeg from "../assets/products/flange-nonveg.jpg";
import flangeMedical from "../assets/products/flange-medical.jpg";
import flangeSaloon from "../assets/products/flange-saloon.jpg";
import flangeClinic from "../assets/products/flange-clinic.jpg";
import ultraSlimBlack from "../assets/products/ultra-slim-black.jpg";
import ultraSlimBig from "../assets/products/ultra-slim-big.jpg";

const GALLERY_ITEMS = [
  { category: "Restaurants", tall: true, image: flangeNonVeg },
  { category: "Shops", tall: false, image: flangeMedical },
  { category: "Salons", tall: false, image: flangeSaloon },
  { category: "Clinics", tall: true, image: flangeClinic },
  { category: "Hotels", tall: false, image: ultraSlimBlack },
  { category: "Offices", tall: true, image: ultraSlimBig },
];

export function InstallationGallery() {
  return (
    <section id="gallery" className="px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-teal">Installations</span>
            <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
              Real signage, real businesses.
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-paper hover:text-amber transition-colors"
          >
            View full gallery <ArrowRight size={15} />
          </Link>
        </div>

        <div className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`group relative mb-4 rounded-2xl overflow-hidden border border-line bg-surface flex items-end p-5 ${
                item.tall ? "h-72" : "h-52"
              }`}
            >
              <img
                src={item.image}
                alt={item.category}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <span className="relative text-sm font-medium text-paper bg-ink/60 backdrop-blur px-3 py-1.5 rounded-full">
                {item.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section className="px-4 md:px-8 py-16 md:py-24 bg-surface/40 border-y border-line">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-amber">The Difference</span>
        <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
          See the difference signage makes.
        </h2>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative h-80 md:h-96 rounded-3xl overflow-hidden border border-line select-none">
          {/* After (base layer, full width) */}
          <div className="absolute inset-0 bg-gradient-to-br from-surface-raised to-surface flex items-center justify-center">
            <div className="text-center px-6">
              <div className="w-40 h-20 mx-auto rounded-lg border-2 border-amber shadow-[0_0_40px_10px_rgba(255,176,32,0.35)] flex items-center justify-center mb-4">
                <span className="font-display text-sm text-amber tracking-wide">YOUR BRAND</span>
              </div>
              <p className="text-sm font-medium text-paper">With LED Signage</p>
            </div>
          </div>
          {/* Before (clipped overlay) */}
          <div
            className="absolute inset-0 bg-surface flex items-center justify-center overflow-hidden"
            style={{ width: `${pos}%` }}
          >
            <div className="text-center px-6" style={{ width: "100%", minWidth: "320px" }}>
              <div className="w-40 h-20 mx-auto rounded-lg border border-line/60 flex items-center justify-center mb-4 opacity-50">
                <span className="font-display text-sm text-paper-dim tracking-wide">YOUR BRAND</span>
              </div>
              <p className="text-sm font-medium text-paper-dim">Without Signage</p>
            </div>
          </div>
          {/* Handle */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-paper/80"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-paper flex items-center justify-center text-ink text-xs font-bold">
              ⇔
            </div>
          </div>
          <input
            type="range"
            min={5}
            max={95}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Compare before and after"
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          />
        </div>
        <div className="flex justify-between mt-3 text-xs font-mono uppercase tracking-wider text-paper-dim">
          <span>Without Signage</span>
          <span>With Our LED Signage</span>
        </div>
      </div>
    </section>
  );
}
