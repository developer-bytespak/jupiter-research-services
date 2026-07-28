import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import ServicesShowcase from "@/components/ServicesShowcase";
import SupplyJourney from "@/components/SupplyJourney";
import FinalCTA from "@/components/FinalCTA";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Jupiter Research Services delivers comparator sourcing, ancillary supply, labeling, secondary packaging, storage & distribution, consultation, project management and placebo manufacturing.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Clinical trial supply services, end to end"
        intro="A complete, integrated suite of services supporting sponsors, CROs, CDMOs and CMOs — from strategic sourcing through diligent global distribution."
      >
        <Button href="/contact" size="lg" arrow>
          Discuss Your Project
        </Button>
      </PageHero>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Our Services" title="Explore our capabilities" />
          <ServicesShowcase className="mt-12" />
        </div>
      </section>

      <SupplyJourney />
      <FinalCTA />
    </>
  );
}
