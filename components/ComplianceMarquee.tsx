import { complianceStandards } from "@/data/siteData";
import { IconShield } from "./Icons";

/**
 * Continuously scrolling strip of the regulatory standards JRS works to.
 * Purely decorative motion; pauses on hover and respects reduced motion.
 */
export default function ComplianceMarquee() {
  const items = [...complianceStandards, ...complianceStandards];
  return (
    <section
      className="border-y border-line bg-white py-6"
      aria-label="Regulatory standards and compliance"
    >
      <div className="container-x mb-4">
        <p className="label-eyebrow justify-center text-center sm:justify-start sm:text-left">
          <span className="h-px w-8 bg-champagne" aria-hidden="true" />
          Aligned to global regulatory standards
        </p>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee-track flex w-max items-center gap-4">
          {items.map((label, i) => (
            <li
              key={`${label}-${i}`}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-cream px-5 py-2.5"
            >
              <IconShield className="h-4 w-4 text-sage" />
              <span className="whitespace-nowrap text-sm font-medium text-forest">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
