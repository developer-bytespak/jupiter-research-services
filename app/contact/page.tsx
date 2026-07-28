import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "@/components/ContactForm";
import MapEmbed from "@/components/MapEmbed";
import { IconPhone, IconMail, IconPin } from "@/components/Icons";
import { siteInfo, locations } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Jupiter Research Services about clinical trial supply, comparator sourcing and pharmaceutical services. Email projects@jrsllc.com or call +1 848 248 1611.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your clinical supply"
        intro="Reach out about comparator sourcing, supply strategy, or any stage of your clinical-to-commercial supply chain. Our team will respond promptly."
      />

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:items-start">
          {/* Details */}
          <div>
            <h2 className="heading-serif text-[clamp(1.5rem,3vw,2rem)]">
              Get in touch
            </h2>
            <div className="mt-6 space-y-3">
              <a
                href={`tel:${siteInfo.phoneHref}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4 text-forest transition-colors hover:border-champagne"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-mist">
                  <IconPhone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-label text-muted">
                    Phone
                  </span>
                  <span className="font-medium">{siteInfo.phone}</span>
                </span>
              </a>
              <a
                href={`mailto:${siteInfo.email}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4 text-forest transition-colors hover:border-champagne"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-mist">
                  <IconMail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-label text-muted">
                    Email
                  </span>
                  <span className="font-medium">{siteInfo.email}</span>
                </span>
              </a>
            </div>

            <h3 className="mt-10 text-xs font-medium uppercase tracking-label text-muted">
              Our Offices
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {locations.map((loc) => (
                <div
                  key={loc.region}
                  className="flex gap-3 rounded-2xl border border-line bg-cream px-5 py-4"
                >
                  <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-champagne" />
                  <div>
                    <p className="text-sm font-semibold text-forest">
                      {loc.region}
                    </p>
                    <address className="mt-1 not-italic text-[14px] leading-relaxed text-muted">
                      {loc.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                      {loc.note && (
                        <span className="mt-1 block text-[13px] text-muted/80">
                          {loc.note}
                        </span>
                      )}
                    </address>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <AnimatedSection>
            <ContactForm variant="full" />
          </AnimatedSection>
        </div>
      </section>

      <section className="section-ivory py-12 sm:py-16">
        <div className="container-x">
          <MapEmbed className="h-[380px]" />
        </div>
      </section>
    </>
  );
}
