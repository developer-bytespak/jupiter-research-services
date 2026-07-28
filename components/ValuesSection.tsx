import SectionHeader from "./SectionHeader";
import AnimatedSection from "./AnimatedSection";
import { values } from "@/data/siteData";

export default function ValuesSection() {
  return (
    <section className="section-ivory py-20 sm:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Core Values"
          title="The values that shape how we deliver."
        />

        <div className="mt-12 border-t border-line">
          {values.map((value, i) => (
            <AnimatedSection key={value.title} delay={i * 0.05}>
              <div className="group grid grid-cols-1 items-baseline gap-4 border-b border-line py-8 transition-colors duration-500 hover:bg-white/40 md:grid-cols-[0.9fr_1.1fr] md:gap-10 md:px-4">
                <div className="flex items-baseline gap-5">
                  <span className="font-sans text-sm text-champagne">
                    0{i + 1}
                  </span>
                  <h3 className="font-serif text-3xl text-forest transition-colors duration-500 group-hover:text-terracotta sm:text-4xl md:text-[2.75rem]">
                    {value.title}
                  </h3>
                </div>
                <p className="body-text md:pt-2">{value.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
