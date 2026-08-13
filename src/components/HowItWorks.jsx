const STEPS = [
  { n: "01", title: "Choose Your Product", desc: "Pick from our board, lollipop, frame or custom signage range." },
  { n: "02", title: "Share Your Logo & Details", desc: "Tell us your business name, type and design preferences." },
  { n: "03", title: "We Prepare Your Design", desc: "Get a free preview and approve it before we manufacture." },
  { n: "04", title: "We Manufacture & Deliver", desc: "Your board is built, packed securely and shipped Pan India." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 md:px-8 py-16 md:py-24 bg-surface/40 border-y border-line">
      <div className="max-w-6xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-widest text-amber">Process</span>
        <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2 mb-14">
          How it works.
        </h2>

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          <div className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-line" />
          {STEPS.map((step) => (
            <div key={step.n} className="relative flex flex-col items-start">
              <div className="w-12 h-12 rounded-full bg-ink border border-line flex items-center justify-center font-mono text-sm text-amber mb-5 relative z-10">
                {step.n}
              </div>
              <h3 className="font-display font-semibold text-paper mb-1.5">{step.title}</h3>
              <p className="text-sm text-paper-dim leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
