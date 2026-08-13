import { useState } from "react";
import { Star, ChevronDown } from "lucide-react";
import { testimonials, faqs } from "../data/products";

export function Testimonials() {
  return (
    <section className="px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-amber">Testimonials</span>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
            What business owners say.
          </h2>
        </div>

        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="min-w-[280px] md:min-w-0 rounded-2xl border border-line bg-surface p-6 flex flex-col gap-4"
            >
              <div className="flex gap-0.5 text-amber">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < t.rating ? "currentColor" : "none"} strokeWidth={1.5} />
                ))}
              </div>
              <p className="text-sm text-paper leading-relaxed">{t.review}</p>
              <div className="mt-auto pt-3 border-t border-line">
                <div className="text-sm font-semibold text-paper">{t.name}</div>
                <div className="text-xs text-paper-dim">{t.business} · {t.city}</div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-paper-dim mt-4 font-mono">
          Placeholder reviews — replace with real, verified customer testimonials before launch.
        </p>
      </div>
    </section>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="px-4 md:px-8 py-16 md:py-24 bg-surface/40 border-y border-line">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-teal">FAQ</span>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
            Questions, answered.
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className="rounded-xl border border-line bg-ink overflow-hidden">
                <button
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={open}
                >
                  <span className="font-medium text-paper text-sm">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-paper-dim transition-transform ${open ? "rotate-180 text-amber" : ""}`}
                  />
                </button>
                {open && (
                  <div className="px-5 pb-4 text-sm text-paper-dim leading-relaxed">{item.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
