import CustomDesignSection from "../components/CustomDesignSection";
import HowItWorks from "../components/HowItWorks";

export default function CustomDesign() {
  return (
    <div className="pt-28 md:pt-36">
      <div className="px-4 md:px-8 max-w-4xl mx-auto text-center mb-6">
        <span className="text-xs font-mono uppercase tracking-widest text-amber">Custom Signage</span>
        <h1 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2">
          Have a different requirement? We'll design it around your business.
        </h1>
      </div>
      <CustomDesignSection />
      <HowItWorks />
    </div>
  );
}
