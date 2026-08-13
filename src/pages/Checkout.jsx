import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CreditCard, Smartphone, Landmark, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import ProductVisual from "../components/ProductVisual";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "card", label: "Cards", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", icon: Landmark },
];

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [payment, setPayment] = useState("upi");
  const [placed, setPlaced] = useState(false);

  const shipping = items.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // NOTE: In production, this submits to a backend that creates the order
    // and initiates the payment gateway session. No secret keys belong in
    // this frontend code.
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <div className="pt-40 pb-24 px-4 max-w-lg mx-auto text-center">
        <CheckCircle2 size={48} className="text-teal mx-auto mb-5" />
        <h1 className="font-display font-semibold text-2xl text-paper mb-3">Order placed successfully.</h1>
        <p className="text-paper-dim mb-8">
          We've received your order and will confirm details on WhatsApp / phone shortly. This is a
          frontend preview — connect a real payment gateway and order backend before going live.
        </p>
        <Link to="/products" className="inline-block bg-amber text-ink font-semibold px-6 py-3 rounded-full">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-24 px-4 text-center">
        <p className="text-paper-dim mb-4">Your cart is empty.</p>
        <Link to="/products" className="text-amber font-semibold hover:underline">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="pt-28 md:pt-36 px-4 md:px-8 pb-24 max-w-6xl mx-auto">
      <h1 className="font-display font-semibold text-3xl text-paper mb-10">Checkout</h1>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10">
        <form onSubmit={handlePlaceOrder} className="flex flex-col gap-5">
          <h2 className="font-display font-semibold text-lg text-paper">Delivery Details</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Full Name" required><input required type="text" className="input" /></Field>
            <Field label="Mobile Number" required><input required type="tel" className="input" /></Field>
          </div>
          <Field label="Email" required><input required type="email" className="input" /></Field>
          <Field label="Address" required><textarea required rows={2} className="input resize-none" /></Field>
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="City" required><input required type="text" className="input" /></Field>
            <Field label="State" required><input required type="text" className="input" /></Field>
            <Field label="Pincode" required><input required type="text" className="input" /></Field>
          </div>
          <Field label="Order Notes"><textarea rows={2} className="input resize-none" placeholder="Anything we should know?" /></Field>

          <h2 className="font-display font-semibold text-lg text-paper mt-4">Payment Method</h2>
          <div className="grid grid-cols-3 gap-3">
            {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => (
              <button
                type="button"
                key={id}
                onClick={() => setPayment(id)}
                className={`flex flex-col items-center gap-2 py-4 rounded-xl border transition-colors ${
                  payment === id ? "border-amber bg-amber/10" : "border-line text-paper-dim"
                }`}
              >
                <Icon size={20} className={payment === id ? "text-amber" : ""} />
                <span className="text-xs font-medium text-paper">{label}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-paper-dim -mt-2">
            Payment is processed securely by our payment gateway partner at the next step. No card details are stored on this site.
          </p>

          <button type="submit" className="mt-4 bg-amber text-ink font-semibold rounded-full py-4 hover:brightness-110 transition-all">
            Place Order — ₹{total}
          </button>
        </form>

        <div className="rounded-2xl border border-line bg-surface p-6 h-fit">
          <h2 className="font-display font-semibold text-lg text-paper mb-5">Order Summary</h2>
          <div className="flex flex-col gap-4 mb-5">
            {items.map((item) => (
              <div key={item.cartId} className="flex gap-3">
                <div className="w-14 h-14 rounded-lg bg-ink border border-line p-1.5 shrink-0">
                  <ProductVisual visual={item.visual} glow={false} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-paper truncate">{item.name}</p>
                  <p className="text-xs text-paper-dim">Qty {item.quantity} {item.size && `· ${item.size}`}</p>
                </div>
                <span className="font-mono text-sm text-paper">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-line pt-4 flex flex-col gap-2 text-sm">
            <div className="flex justify-between text-paper-dim"><span>Subtotal</span><span className="font-mono">₹{subtotal}</span></div>
            <div className="flex justify-between text-paper-dim"><span>Shipping</span><span className="font-mono">₹{shipping}</span></div>
            <div className="flex justify-between text-paper font-semibold text-base pt-2 border-t border-line"><span>Total</span><span className="font-mono">₹{total}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children, required }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-paper-dim">{label}{required && <span className="text-signal"> *</span>}</span>
      {children}
    </label>
  );
}
