import { Link } from "react-router-dom";
import { Star, MessageCircle } from "lucide-react";
import ProductVisual from "./ProductVisual";
import { buildWhatsAppLink } from "../config/site";

export default function ProductCard({ product }) {
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : null;

  return (
    <div className="group edge-glow relative rounded-2xl border border-line bg-surface flex flex-col overflow-hidden">
      <Link to={`/products/${product.slug}`} className="block aspect-[4/3] relative overflow-hidden">
        {product.badge && (
          <span className="absolute top-4 left-4 z-10 text-[10px] font-mono font-semibold tracking-wider uppercase bg-amber text-ink px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute top-4 right-4 z-10 text-[10px] font-mono font-semibold tracking-wider uppercase bg-signal text-white px-2.5 py-1 rounded-full">
            {discount}% OFF
          </span>
        )}
        <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
          <ProductVisual visual={product.visual} image={product.images?.[0]} alt={product.name} className="w-full h-full" />
        </div>
      </Link>

      <div className="p-5 border-t border-line flex flex-col gap-3 flex-1">
        <div>
          <Link to={`/products/${product.slug}`}>
            <h3 className="font-display font-semibold text-paper leading-snug hover:text-amber transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-paper-dim mt-1 line-clamp-2">{product.description}</p>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <div className="flex items-center gap-0.5 text-amber">
            <Star size={13} fill="currentColor" strokeWidth={0} />
            <span className="font-medium text-paper">{product.rating}</span>
          </div>
          <span className="text-paper-dim">({product.reviewCount})</span>
          {product.customizable && (
            <span className="ml-auto text-[10px] font-mono uppercase tracking-wide text-teal border border-teal/30 rounded-full px-2 py-0.5">
              Customizable
            </span>
          )}
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-mono text-lg font-semibold text-paper">₹{product.price}</span>
          {product.compareAtPrice && (
            <span className="font-mono text-sm text-paper-dim line-through">₹{product.compareAtPrice}</span>
          )}
        </div>

        <div className="flex gap-2 mt-auto pt-1">
          <Link
            to={`/products/${product.slug}`}
            className="flex-1 text-center bg-amber text-ink text-sm font-semibold rounded-full py-2.5 hover:brightness-110 transition-all"
          >
            Buy Now
          </Link>
          <a
            href={buildWhatsAppLink({ productName: product.name })}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Customize on WhatsApp"
            className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full border border-line hover:border-teal hover:text-teal transition-colors"
          >
            <MessageCircle size={17} />
          </a>
        </div>
      </div>
    </div>
  );
}
