import Hero from "@/components/Hero";
import ComplianceMarquee from "@/components/ComplianceMarquee";
import HomeAbout from "@/components/HomeAbout";
import HomeNetwork from "@/components/HomeNetwork";
import SectionHeader from "@/components/SectionHeader";
import ServicesShowcase from "@/components/ServicesShowcase";
import SupplyJourney from "@/components/SupplyJourney";
import VideoShowcase from "@/components/VideoShowcase";
import HomeContact from "@/components/HomeContact";
import FinalCTA from "@/components/FinalCTA";
import { Button } from "@/components/Button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ComplianceMarquee />
      <HomeAbout />
      <HomeNetwork />

      {/* What We Do */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="What We Do"
              title="Clinical trial supply services, end to end"
              intro="A complete suite of services supporting sponsors, CROs, CDMOs and CMOs — from sourcing to distribution."
            />
            <Button href="/services" variant="secondary" size="md" arrow>
              All Services
            </Button>
          </div>
          <ServicesShowcase className="mt-14" />
        </div>
      </section>

      <SupplyJourney />
      <VideoShowcase />
      <HomeContact />
      <FinalCTA />
    </>
  );
}
