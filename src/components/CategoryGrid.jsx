import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categories } from "../data/products";
import ProductVisual from "./ProductVisual";

export default function CategoryGrid() {
  return (
    <section className="px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber">Catalog</span>
            <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
              Built for how your business shows up.
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className="group edge-glow relative rounded-2xl border border-line bg-surface overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] flex items-center justify-center overflow-hidden">
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                  <ProductVisual visual={cat.visual} image={cat.image} alt={cat.name} className="w-full h-full" />
                </div>
              </div>
              <div className="p-6 border-t border-line flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-semibold text-lg text-paper mb-1.5">{cat.name}</h3>
                  <p className="text-sm text-paper-dim leading-relaxed">{cat.tagline}</p>
                </div>
                <span className="shrink-0 w-9 h-9 rounded-full border border-line flex items-center justify-center group-hover:bg-amber group-hover:border-amber group-hover:text-ink transition-colors">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
