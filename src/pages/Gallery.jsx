const CATEGORIES = ["Restaurants", "Shops", "Salons", "Clinics", "Hotels", "Offices"];

export default function Gallery() {
  const items = Array.from({ length: 18 }, (_, i) => ({
    category: CATEGORIES[i % CATEGORIES.length],
    tall: i % 3 === 0,
  }));

  return (
    <div className="pt-28 md:pt-36 px-4 md:px-8 pb-24 max-w-7xl mx-auto">
      <div className="mb-10 max-w-xl">
        <span className="text-xs font-mono uppercase tracking-widest text-teal">Gallery</span>
        <h1 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
          Real installations, real businesses.
        </h1>
      </div>

      <div className="columns-2 md:columns-4 gap-4">
        {items.map((item, i) => (
          <div
            key={i}
            className={`group relative mb-4 rounded-2xl overflow-hidden border border-line bg-gradient-to-br from-surface to-surface-raised flex items-end p-5 ${
              item.tall ? "h-72" : "h-48"
            }`}
          >
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_30%_20%,var(--color-amber),transparent_45%),radial-gradient(circle_at_80%_80%,var(--color-teal),transparent_45%)] group-hover:opacity-60 transition-opacity" />
            <span className="relative text-sm font-medium text-paper bg-ink/60 backdrop-blur px-3 py-1.5 rounded-full">
              {item.category}
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-paper-dim mt-4 font-mono">
        Illustrative preview — replace with real installation photography before launch.
      </p>
    </div>
  );
}
