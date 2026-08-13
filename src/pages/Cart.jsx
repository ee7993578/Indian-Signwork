import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import ProductVisual from "../components/ProductVisual";

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-24 px-4 text-center">
        <ShoppingBag size={40} className="text-paper-dim mx-auto mb-4" />
        <p className="text-paper-dim mb-4">Your cart is empty.</p>
        <Link to="/products" className="text-amber font-semibold hover:underline">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="pt-28 md:pt-36 px-4 md:px-8 pb-24 max-w-4xl mx-auto">
      <h1 className="font-display font-semibold text-3xl text-paper mb-10">Your Cart</h1>
      <div className="flex flex-col gap-4 mb-8">
        {items.map((item) => (
          <div key={item.cartId} className="flex gap-4 items-center rounded-xl border border-line bg-surface p-4">
            <div className="w-20 h-20 rounded-lg bg-ink border border-line p-2 shrink-0">
              <ProductVisual visual={item.visual} glow={false} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-paper">{item.name}</h3>
              <p className="text-xs text-paper-dim mt-0.5">
                {item.size && `Size: ${item.size}`} {item.shape && `· Shape: ${item.shape}`}
              </p>
            </div>
            <div className="flex items-center gap-2 border border-line rounded-full px-1">
              <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center text-paper-dim">
                <Minus size={14} />
              </button>
              <span className="text-sm font-mono w-5 text-center">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center text-paper-dim">
                <Plus size={14} />
              </button>
            </div>
            <span className="font-mono text-paper w-16 text-right">₹{item.price * item.quantity}</span>
            <button onClick={() => removeItem(item.cartId)} className="text-paper-dim hover:text-signal">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-line pt-6">
        <Link to="/products" className="text-sm font-semibold text-paper-dim hover:text-paper">← Continue Shopping</Link>
        <div className="flex items-center gap-6">
          <span className="text-paper-dim text-sm">Subtotal: <span className="font-mono text-paper font-semibold">₹{subtotal}</span></span>
          <Link to="/checkout" className="bg-amber text-ink font-semibold px-6 py-3 rounded-full hover:brightness-110 transition-all">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
