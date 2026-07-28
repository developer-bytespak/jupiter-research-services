import { ReactNode } from "react";
import AnimatedSection from "./AnimatedSection";

export default function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="hero-aurora grain relative overflow-hidden">
      <div className="container-x relative z-10 pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pt-44">
        <div className="max-w-3xl">
          <AnimatedSection>
            <span className="label-eyebrow">
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
              {eyebrow}
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h1 className="heading-serif mt-6 text-[clamp(2.5rem,6vw,5rem)]">
              {title}
            </h1>
          </AnimatedSection>
          {intro && (
            <AnimatedSection delay={0.16}>
              <p className="body-text mt-6 max-w-2xl">{intro}</p>
            </AnimatedSection>
          )}
          {children && (
            <AnimatedSection delay={0.24} className="mt-8">
              {children}
            </AnimatedSection>
          )}
        </div>
      </div>
    </section>
  );
}
