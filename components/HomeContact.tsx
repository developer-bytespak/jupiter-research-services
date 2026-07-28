import Image from "next/image";
import SectionHeader from "./SectionHeader";
import AnimatedSection from "./AnimatedSection";
import ContactForm from "./ContactForm";
import MapEmbed from "./MapEmbed";
import { siteInfo } from "@/data/siteData";
import { IconPhone, IconMail } from "./Icons";

export default function HomeContact() {
  return (
    <section id="contact" className="section-ivory py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:items-start">
        <div>
          <SectionHeader
            eyebrow="Questions? Talk to Us"
            title="Let's build your clinical supply solution"
            intro="Tell us about your study and supply challenges. Our team will respond with the right next step for your program."
          />

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={`tel:${siteInfo.phoneHref}`}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white/80 px-5 py-4 text-forest transition-colors hover:border-champagne"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-mist">
                <IconPhone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-label text-muted">
                  Call us
                </span>
                <span className="font-medium">{siteInfo.phone}</span>
              </span>
            </a>
            <a
              href={`mailto:${siteInfo.email}`}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white/80 px-5 py-4 text-forest transition-colors hover:border-champagne"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-mist">
                <IconMail className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-label text-muted">
                  Email us
                </span>
                <span className="font-medium">{siteInfo.email}</span>
              </span>
            </a>
          </div>

          <AnimatedSection delay={0.1} className="mt-6">
            <div className="overflow-hidden rounded-[24px] border border-line bg-white">
              <Image
                src="/images/jrs/home/contact_phone.png"
                alt="A telephone handset, representing getting in touch with Jupiter Research Services"
                width={834}
                height={672}
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="h-auto w-full"
              />
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.05}>
          <ContactForm variant="compact" />
          <MapEmbed className="mt-6 h-[320px]" />
        </AnimatedSection>
      </div>
    </section>
  );
}
