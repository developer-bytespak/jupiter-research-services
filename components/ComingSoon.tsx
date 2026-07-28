import PageHero from "./PageHero";
import { Button } from "./Button";
import { siteInfo } from "@/data/siteData";
import { IconPhone, IconMail } from "./Icons";

/**
 * Restrained "content coming soon / contact us" state for sections that appear
 * in the navigation/footer but had no reliable source content in the audit
 * (Career, Resources, FAQs). No content is invented here.
 */
export default function ComingSoon({
  eyebrow,
  title,
  message,
}: {
  eyebrow: string;
  title: string;
  message: string;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={message}>
        <div className="flex flex-wrap items-center gap-3">
          <Button href="/contact" size="lg" arrow>
            Contact Us
          </Button>
          <a
            href={`tel:${siteInfo.phoneHref}`}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-6 py-4 text-base font-medium text-forest transition-colors hover:border-champagne"
          >
            <IconPhone className="h-5 w-5 text-champagne" />
            {siteInfo.phone}
          </a>
        </div>
      </PageHero>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x max-w-2xl">
          <div className="rounded-[28px] border border-line bg-cream p-8 text-center sm:p-12">
            <p className="body-text">
              This information is being prepared. In the meantime, our team is
              happy to help directly.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${siteInfo.email}`}
                className="flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-mist transition-colors hover:bg-terracotta"
              >
                <IconMail className="h-4 w-4" />
                {siteInfo.email}
              </a>
              <a
                href={`tel:${siteInfo.phoneHref}`}
                className="flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-forest transition-colors hover:border-champagne"
              >
                <IconPhone className="h-4 w-4 text-champagne" />
                {siteInfo.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
