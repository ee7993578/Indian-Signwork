import { Link } from "react-router-dom";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import ProductVisual from "./ProductVisual";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <button
        aria-label="Close cart"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />
      <div className="relative w-full max-w-md h-full bg-surface border-l border-line flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-line">
          <h2 className="font-display font-semibold text-lg text-paper">Your Cart</h2>
          <button onClick={() => setIsOpen(false)} aria-label="Close" className="text-paper-dim hover:text-paper">
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center px-6">
            <ShoppingBag size={36} className="text-paper-dim" />
            <p className="text-paper-dim text-sm">Your cart is empty.</p>
            <Link
              to="/products"
              onClick={() => setIsOpen(false)}
              className="text-amber text-sm font-semibold hover:underline"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
              {items.map((item) => (
                <div key={item.cartId} className="flex gap-4 border-b border-line pb-4">
                  <div className="w-20 h-20 rounded-lg bg-ink border border-line p-2 shrink-0">
                    <ProductVisual visual={item.visual} glow={false} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-paper truncate">{item.name}</h3>
                    <p className="text-xs text-paper-dim mt-0.5">
                      {item.size ? `Size: ${item.size}` : ""} {item.shape ? `· Shape: ${item.shape}` : ""}
                    </p>
                    {item.businessName && (
                      <p className="text-xs text-teal mt-0.5">For: {item.businessName}</p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 border border-line rounded-full px-1">
                        <button
                          onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center text-paper-dim hover:text-paper"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="text-xs font-mono w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center text-paper-dim hover:text-paper"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="font-mono text-sm text-paper">₹{item.price * item.quantity}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.cartId)}
                    aria-label="Remove item"
                    className="text-paper-dim hover:text-signal shrink-0 h-fit"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="px-6 py-5 border-t border-line">
              <div className="flex items-center justify-between mb-4 text-sm">
                <span className="text-paper-dim">Subtotal</span>
                <span className="font-mono font-semibold text-paper">₹{subtotal}</span>
              </div>
              <p className="text-xs text-paper-dim mb-4">Shipping calculated at checkout.</p>
              <div className="flex flex-col gap-2.5">
                <Link
                  to="/checkout"
                  onClick={() => setIsOpen(false)}
                  className="text-center bg-amber text-ink font-semibold rounded-full py-3 hover:brightness-110 transition-all"
                >
                  Proceed to Checkout
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-center border border-line text-paper font-medium rounded-full py-3 hover:border-teal transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
