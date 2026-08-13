import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Star,
  Minus,
  Plus,
  UploadCloud,
  MessageCircle,
  ShieldCheck,
  Truck,
  PackageCheck,
  CheckCircle2,
  Circle,
  Square as SquareIcon,
} from "lucide-react";
import { getProductBySlug, businessTypes } from "../data/products";
import ProductVisual from "../components/ProductVisual";
import { useCart } from "../context/CartContext";
import { buildWhatsAppLink } from "../config/site";

const GALLERY_LABELS = ["Front view", "Side profile", "LED on", "LED off", "Installed", "Close-up", "Packaging"];

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem, setIsOpen } = useCart();
  const product = getProductBySlug(slug);

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product?.sizes?.[0] || "");
  const [shape, setShape] = useState(product?.shapes?.[0] || "");
  const [logoName, setLogoName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [requirement, setRequirement] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [previewRequested, setPreviewRequested] = useState(false);

  if (!product) {
    return (
      <div className="pt-40 pb-20 text-center">
        <p className="text-paper-dim">Product not found.</p>
        <Link to="/products" className="text-amber font-semibold hover:underline">
          Back to products
        </Link>
      </div>
    );
  }

  const cartItem = () => ({
    productId: product.id,
    name: product.name,
    price: product.price,
    visual: product.visual,
    size,
    shape,
    businessName,
    businessType,
    logoName,
    requirement,
    quantity,
  });

  const handleAddToCart = () => addItem(cartItem());

  const handleBuyNow = () => {
    addItem(cartItem());
    navigate("/checkout");
  };

  const handlePreview = (e) => {
    e.preventDefault();
    setPreviewRequested(true);
  };

  return (
    <div className="pt-28 md:pt-36 px-4 md:px-8 pb-20 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <div className="edge-glow rounded-2xl border border-line bg-surface p-10 aspect-square mb-4">
            <ProductVisual visual={product.visual} />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {GALLERY_LABELS.map((label, i) => (
              <button
                key={label}
                onClick={() => setActiveImage(i)}
                className={`shrink-0 w-16 h-16 rounded-lg border p-2 flex flex-col items-center justify-center gap-0.5 ${
                  activeImage === i ? "border-amber" : "border-line"
                }`}
              >
                <div className="w-8 h-8">
                  <ProductVisual visual={product.visual} glow={false} />
                </div>
              </button>
            ))}
          </div>
          <p className="text-[11px] text-paper-dim mt-2 font-mono">
            Showing: {GALLERY_LABELS[activeImage]} — placeholder visual, replace with real product photography.
          </p>
        </div>

        {/* Info + customization */}
        <div>
          {product.badge && (
            <span className="inline-block text-[10px] font-mono font-semibold tracking-wider uppercase bg-amber text-ink px-2.5 py-1 rounded-full mb-3">
              {product.badge}
            </span>
          )}
          <h1 className="font-display font-semibold text-3xl text-paper mb-2">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1 text-amber">
              <Star size={14} fill="currentColor" strokeWidth={0} />
              <span className="text-sm font-medium text-paper">{product.rating}</span>
            </div>
            <span className="text-sm text-paper-dim">({product.reviewCount} reviews)</span>
            <span className="text-sm text-teal ml-2">{product.stock > 0 ? "In stock" : "Out of stock"}</span>
          </div>

          <div className="flex items-baseline gap-3 mb-5">
            <span className="font-mono text-2xl font-semibold text-paper">₹{product.price}</span>
            {product.compareAtPrice && (
              <span className="font-mono text-base text-paper-dim line-through">₹{product.compareAtPrice}</span>
            )}
          </div>

          <p className="text-paper-dim leading-relaxed mb-6">{product.description}</p>

          <form onSubmit={handlePreview} className="flex flex-col gap-5 border-t border-line pt-6">
            {product.sizes.length > 0 && (
              <div>
                <span className="text-xs font-medium text-paper-dim block mb-2">Select Size</span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                        size === s ? "bg-amber text-ink border-amber" : "border-line text-paper-dim hover:text-paper"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.shapes.length > 0 && (
              <div>
                <span className="text-xs font-medium text-paper-dim block mb-2">Choose Your Shape</span>
                <div className="grid grid-cols-2 gap-3">
                  {product.shapes.map((sh) => (
                    <button
                      type="button"
                      key={sh}
                      onClick={() => setShape(sh)}
                      className={`flex flex-col items-center justify-center gap-2 py-6 rounded-2xl border-2 transition-colors ${
                        shape === sh ? "border-amber bg-amber/10" : "border-line hover:border-teal"
                      }`}
                    >
                      {sh.toLowerCase() === "round" ? (
                        <Circle size={28} className={shape === sh ? "text-amber" : "text-paper-dim"} />
                      ) : (
                        <SquareIcon size={28} className={shape === sh ? "text-amber" : "text-paper-dim"} />
                      )}
                      <span className="text-sm font-medium text-paper">{sh}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <Field label="Upload Logo">
              <label className="flex items-center gap-3 border border-dashed border-line rounded-xl px-4 py-3 cursor-pointer hover:border-teal transition-colors">
                <UploadCloud size={18} className="text-paper-dim shrink-0" />
                <span className="text-sm text-paper-dim truncate">
                  {logoName || "Click to upload your logo"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setLogoName(e.target.files?.[0]?.name || "")}
                />
              </label>
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Business Name">
                <input
                  type="text"
                  className="input"
                  placeholder="e.g. Cafe Mocha"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </Field>
              <Field label="Business Type">
                <select className="input" value={businessType} onChange={(e) => setBusinessType(e.target.value)}>
                  <option value="">Select type</option>
                  {businessTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Design Requirement">
              <textarea
                rows={3}
                className="input resize-none"
                placeholder="Colors, text, layout preferences..."
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
              />
            </Field>

            <div>
              <span className="text-xs font-medium text-paper-dim block mb-2">Quantity</span>
              <div className="inline-flex items-center gap-3 border border-line rounded-full px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center text-paper-dim hover:text-paper"
                >
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center font-mono text-sm">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 flex items-center justify-center text-paper-dim hover:text-paper"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {previewRequested && (
              <div className="flex items-center gap-2 text-sm text-teal bg-teal/10 border border-teal/30 rounded-xl px-4 py-3">
                <CheckCircle2 size={16} className="shrink-0" />
                Design preview requested — our team will follow up shortly.
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <button type="submit" className="border border-line text-paper font-semibold rounded-full py-3.5 hover:border-teal hover:text-teal transition-colors">
                Get Design Preview
              </button>
              <button type="button" onClick={handleBuyNow} className="bg-amber text-ink font-semibold rounded-full py-3.5 hover:brightness-110 transition-all">
                Buy Now
              </button>
              <button type="button" onClick={handleAddToCart} className="border border-line text-paper font-semibold rounded-full py-3.5 hover:border-amber transition-colors">
                Add to Cart
              </button>
              <a
                href={buildWhatsAppLink({ productName: product.name, size, quantity })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold rounded-full py-3.5 hover:brightness-105 transition-all"
              >
                <MessageCircle size={17} /> Order on WhatsApp
              </a>
            </div>
          </form>

          <div className="grid sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-line text-xs text-paper-dim">
            <div className="flex items-center gap-2"><ShieldCheck size={15} className="text-amber" /> {product.warranty}</div>
            <div className="flex items-center gap-2"><Truck size={15} className="text-amber" /> {product.shippingTime}</div>
            <div className="flex items-center gap-2"><PackageCheck size={15} className="text-amber" /> {product.includedItems.length} items included</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-paper-dim">{label}</span>
      {children}
    </label>
  );
}
