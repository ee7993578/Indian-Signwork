import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  const filtered = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const setCategory = (id) => {
    if (id === "all") setSearchParams({});
    else setSearchParams({ category: id });
  };

  return (
    <div className="pt-28 md:pt-36 px-4 md:px-8 pb-20 max-w-7xl mx-auto">
      <div className="mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-amber">Catalog</span>
        <h1 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">All Products</h1>
        <p className="text-paper-dim mt-2 max-w-lg">
          Every board is customizable with your logo, business name and branding.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-10 pb-1">
        <button
          onClick={() => setCategory("all")}
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            activeCategory === "all"
              ? "bg-amber text-ink border-amber"
              : "border-line text-paper-dim hover:text-paper"
          }`}
        >
          All Products
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              activeCategory === cat.id
                ? "bg-amber text-ink border-amber"
                : "border-line text-paper-dim hover:text-paper"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-paper-dim text-center py-20">No products found in this category yet.</p>
      )}
    </div>
  );
}
