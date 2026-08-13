import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "../config/site";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-24 md:bottom-8 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-black/40 hover:scale-105 transition-transform"
    >
      <MessageCircle size={26} className="text-white" fill="white" strokeWidth={0} />
    </a>
  );
}
