import AnimatedSection from "./AnimatedSection";
import SafeImage from "./SafeImage";

/**
 * Alternating image + text feature row used across internal content pages
 * (Standards of Excellence, Global Market Access, etc.).
 */
export default function FeatureRow({
  eyebrow,
  title,
  subtitle,
  body,
  image,
  alt,
  reverse = false,
  aspect = "aspect-[4/5]",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  body: string[];
  image: string;
  alt: string;
  reverse?: boolean;
  aspect?: string;
}) {
  return (
    <AnimatedSection>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className={reverse ? "lg:order-2" : ""}>
          {eyebrow && (
            <span className="label-eyebrow">
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h2 className="heading-serif mt-4 text-[clamp(1.7rem,3.4vw,2.6rem)]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 font-serif text-lg text-terracotta">{subtitle}</p>
          )}
          <div className="mt-5 space-y-4">
            {body.map((p) => (
              <p key={p} className="body-text">
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className={reverse ? "lg:order-1" : ""}>
          <div className="overflow-hidden rounded-[28px] border border-line shadow-soft">
            <SafeImage
              src={image}
              alt={alt}
              variant="home"
              fill
              className={aspect}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
