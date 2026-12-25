import type { Metadata } from "next";
import Hero from "@/components/Hero"
import ServicesSection from "@/components/ServicesSection"
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import RegisteredRegulatedSection from "@/components/RegisteredRegulatedSection"
import ClientReviews from "@/components/ClientReviews"


export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div>

      <Hero />
      <ServicesSection />
      <WhyChooseUsSection />
      <RegisteredRegulatedSection />
      <ClientReviews />

    </div>
  );
}
