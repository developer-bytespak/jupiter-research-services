import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";
import { IconPill, IconBox, IconTruck, IconTemperature } from "./Icons";

const steps = [
  {
    icon: IconPill,
    title: "Comparator & Ancillary Sourcing",
    body: "Audited, licensed sourcing of comparators, specialty drugs and ancillary supplies.",
  },
  {
    icon: IconBox,
    title: "Packaging & Labeling",
    body: "Compliant secondary packaging, kitting, blinding and clinical trial labeling.",
  },
  {
    icon: IconTemperature,
    title: "Storage",
    body: "Temperature-controlled, GDP-standard facilities with 24x7 monitoring.",
  },
  {
    icon: IconTruck,
    title: "Diligent Distribution",
    body: "Validated shippers and a global logistics network assuring on-time delivery.",
  },
];

export default function SupplyJourney() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Simplified Sourcing to Diligent Distribution"
          title="One integrated supply chain, end to end"
          intro="A single, accountable partner across every stage — reducing complexity, cost and risk for global clinical trials."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <AnimatedSection key={step.title} delay={i * 0.08}>
              <div className="relative flex h-full flex-col rounded-[24px] border border-line bg-cream p-7">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-mist">
                    <step.icon className="h-6 w-6" />
                  </span>
                  <span className="font-serif text-3xl text-champagne">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-forest">{step.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                  {step.body}
                </p>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center text-champagne lg:flex"
                  >
                    <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
                      <path
                        d="M4 10h11M11 5l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
