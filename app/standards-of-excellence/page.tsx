import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FeatureRow from "@/components/FeatureRow";
import ComplianceMarquee from "@/components/ComplianceMarquee";
import FinalCTA from "@/components/FinalCTA";
import { Button } from "@/components/Button";
import { standards } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Standards of Excellence",
  description:
    "Quality, global compliance and a 3PL warehouse network — the standards behind Jupiter Research Services' clinical trial supply operations.",
  alternates: { canonical: "/standards-of-excellence" },
};

export default function StandardsPage() {
  const { quality, compliance, warehouses } = standards;
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="Standards of Excellence"
        intro="Above and beyond the standards — quality, compliance and a diligent global distribution network underpin everything we do."
      >
        <Button href="/contact" size="lg" arrow>
          Talk to Our Team
        </Button>
      </PageHero>

      <ComplianceMarquee />

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x space-y-20 lg:space-y-28">
          <FeatureRow
            eyebrow="Quality"
            title={quality.title}
            body={quality.body}
            image={quality.image}
            alt={quality.alt}
          />
          <FeatureRow
            eyebrow="Global Compliance"
            title={compliance.title}
            body={compliance.body}
            image={compliance.image}
            alt={compliance.alt}
            reverse
          />
          <FeatureRow
            eyebrow="Our Warehouses"
            title={warehouses.title}
            subtitle={warehouses.subtitle}
            body={warehouses.body}
            image={warehouses.image}
            alt={warehouses.alt}
          />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
