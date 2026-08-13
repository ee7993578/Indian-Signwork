import { Phone, MessageCircle, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { buildWhatsAppLink, buildCallLink } from "../config/site";

export default function MobileFloatingCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-surface/98 backdrop-blur-md flex">
      <a
        href={buildCallLink()}
        className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 text-paper-dim active:text-amber"
      >
        <Phone size={18} />
        <span className="text-[11px] font-medium">Call</span>
      </a>
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 text-paper-dim active:text-teal border-l border-r border-line"
      >
        <MessageCircle size={18} />
        <span className="text-[11px] font-medium">WhatsApp</span>
      </a>
      <Link
        to="/products"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 bg-amber text-ink"
      >
        <ShoppingBag size={18} />
        <span className="text-[11px] font-semibold">Buy Now</span>
      </Link>
    </div>
  );
}
