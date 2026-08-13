import Hero from "../components/Hero";
import CategoryGrid from "../components/CategoryGrid";
import WhyChooseUs from "../components/WhyChooseUs";
import FeaturedProducts from "../components/FeaturedProducts";
import CustomDesignSection from "../components/CustomDesignSection";
import HowItWorks from "../components/HowItWorks";
import { InstallationGallery, BeforeAfter } from "../components/GalleryAndBeforeAfter";
import { VideoSection, UseCases, TrustStats } from "../components/VideoAndUseCases";
import { Testimonials, FAQSection } from "../components/TestimonialsAndFAQ";
import { FinalCTA } from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <WhyChooseUs />
      <FeaturedProducts />
      <CustomDesignSection />
      <HowItWorks />
      <InstallationGallery />
      <BeforeAfter />
      <VideoSection />
      <UseCases />
      <TrustStats />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
