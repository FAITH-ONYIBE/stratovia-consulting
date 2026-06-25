import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import FeaturedInsights from "@/components/home/FeaturedInsights";
import IndustriesSection from "@/components/home/IndustriesSection";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";
import ClientImpact from "@/components/home/ClientImpact";
import LeadershipPreview from "@/components/home/LeadershipPreview";
import HomeCTA from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "Stratovia Consulting | Strategy. Transformation. Lasting Impact.",
  description:
    "Stratovia Consulting is a global management and technology consulting firm helping organizations solve complex business challenges and create lasting value.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <IndustriesSection />
      <CapabilitiesSection />
      <FeaturedInsights />
      <ClientImpact />
      <LeadershipPreview />
      <HomeCTA />
    </>
  );
}
