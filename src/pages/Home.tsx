import { PAGE_META } from "@/data/site";
import { faqPageSchema } from "@/lib/schema";
import { useSeo } from "@/lib/seo";
import { Hero, TrustStrip } from "@/sections/Hero";
import { ServicesSection, AboutSection } from "@/sections/ServicesAbout";
import { WhySection, ProcessSection } from "@/sections/WhyProcess";
import { LocationsSection, TestimonialsSection } from "@/sections/LocationsFeedback";
import { FaqSection, QuoteSection } from "@/sections/FaqQuote";
import { CargoJourney } from "@/sections/CargoJourney";

export function HomePage() {
  useSeo({
    title: PAGE_META.home.title,
    description: PAGE_META.home.description,
    path: "/",
    image: PAGE_META.home.image,
    jsonLd: faqPageSchema(),
  });

  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <AboutSection />
      <CargoJourney />
      <WhySection />
      <ProcessSection />
      <LocationsSection />
      <TestimonialsSection />
      <FaqSection />
      <QuoteSection />
    </>
  );
}
