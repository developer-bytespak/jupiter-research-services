import { ReactNode } from "react";
import AnimatedSection from "./AnimatedSection";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  className = "",
  titleClassName = "",
}: Props) {
  const isCenter = align === "center";
  return (
    <AnimatedSection
      className={`flex flex-col gap-5 ${
        isCenter ? "items-center text-center" : "items-start"
      } ${className}`}
    >
      {eyebrow && (
        <span className="label-eyebrow">
          <span
            className="h-px w-8 bg-champagne"
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`heading-serif text-[clamp(2.15rem,5vw,4.75rem)] ${
          isCenter ? "max-w-4xl" : "max-w-3xl"
        } ${titleClassName}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`body-text ${isCenter ? "max-w-2xl" : "max-w-2xl"}`}
        >
          {intro}
        </p>
      )}
    </AnimatedSection>
  );
}
