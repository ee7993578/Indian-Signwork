import ultraSlimWhite from "../assets/products/ultra-slim-white.jpg";
import ultraSlimBlack from "../assets/products/ultra-slim-black.jpg";
import ultraSlimBig from "../assets/products/ultra-slim-big.jpg";
import flangeCafe from "../assets/products/flange-cafe.jpg";
import flangeSaloon from "../assets/products/flange-saloon.jpg";
import flangeClinic from "../assets/products/flange-clinic.jpg";
import flangeClinicHindi from "../assets/products/flange-clinic-hindi.jpg";
import flangeMedical from "../assets/products/flange-medical.jpg";
import flangeNonVeg from "../assets/products/flange-nonveg.jpg";
import photoFrameTabletop from "../assets/products/photo-frame-tabletop.jpg";
import photoFrameWall from "../assets/products/photo-frame-wall.jpg";

const ITEMS = [
  { category: "Restaurants", image: flangeNonVeg, tall: true },
  { category: "Shops", image: flangeMedical, tall: false },
  { category: "Salons", image: flangeSaloon, tall: false },
  { category: "Clinics", image: flangeClinic, tall: true },
  { category: "Hotels", image: ultraSlimBlack, tall: false },
  { category: "Offices", image: ultraSlimBig, tall: true },
  { category: "Cafes", image: flangeCafe, tall: false },
  { category: "Clinics", image: flangeClinicHindi, tall: true },
  { category: "Restaurants", image: photoFrameWall, tall: false },
  { category: "Shops", image: ultraSlimWhite, tall: true },
  { category: "Restaurants", image: photoFrameTabletop, tall: false },
  { category: "Salons", image: flangeSaloon, tall: false },
  { category: "Offices", image: ultraSlimBlack, tall: true },
  { category: "Clinics", image: flangeMedical, tall: false },
  { category: "Cafes", image: flangeCafe, tall: true },
  { category: "Hotels", image: ultraSlimBig, tall: false },
  { category: "Restaurants", image: flangeNonVeg, tall: false },
  { category: "Shops", image: photoFrameWall, tall: true },
];

export default function Gallery() {
  return (
    <div className="pt-28 md:pt-36 px-4 md:px-8 pb-24 max-w-7xl mx-auto">
      <div className="mb-10 max-w-xl">
        <span className="text-xs font-mono uppercase tracking-widest text-teal">Gallery</span>
        <h1 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
          Real installations, real businesses.
        </h1>
      </div>

      <div className="columns-2 md:columns-4 gap-4">
        {ITEMS.map((item, i) => (
          <div
            key={i}
            className={`group relative mb-4 rounded-2xl overflow-hidden border border-line bg-surface flex items-end p-5 ${
              item.tall ? "h-72" : "h-48"
            }`}
          >
            <img
              src={item.image}
              alt={item.category}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <span className="relative text-sm font-medium text-paper bg-ink/60 backdrop-blur px-3 py-1.5 rounded-full">
              {item.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
