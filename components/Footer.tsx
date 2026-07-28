import Link from "next/link";
import {
  siteInfo,
  locations,
  footerTalkToUs,
  footerSupport,
  newsletterLine,
} from "@/data/siteData";
import Logo from "./Logo";
import { Button } from "./Button";
import { IconPhone, IconMail, IconGlobe, IconPin } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-mist">
      {/* Huge faint background word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-serif text-[22vw] font-semibold leading-none text-white/[0.035] sm:text-[16vw]"
      >
        JUPITER
      </div>

      <div className="container-x relative z-10 pb-8 pt-16 sm:pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo inverted />
            <p className="mt-5 text-[15px] leading-relaxed text-mist/70">
              {siteInfo.shortDescription}
            </p>
            <p className="mt-3 text-[15px] font-medium text-champagne">
              {siteInfo.tagline}
            </p>
            <div className="mt-6">
              <Button href="/contact" variant="gold" size="sm" arrow>
                Talk to Us
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-label text-mist/50">
              Talk to Us
            </h3>
            <ul className="mt-5 space-y-3">
              {footerTalkToUs.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-mist/80 transition-colors hover:text-champagne"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-label text-mist/50">
              Support
            </h3>
            <ul className="mt-5 space-y-3">
              {footerSupport.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-mist/80 transition-colors hover:text-champagne"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-xs font-medium uppercase tracking-label text-mist/50">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              <li>
                <a
                  href={`tel:${siteInfo.phoneHref}`}
                  className="flex items-center gap-3 text-mist/85 transition-colors hover:text-champagne"
                >
                  <IconPhone className="h-5 w-5 text-champagne" />
                  {siteInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="flex items-center gap-3 text-mist/85 transition-colors hover:text-champagne"
                >
                  <IconMail className="h-5 w-5 text-champagne" />
                  {siteInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-mist/85">
                <IconGlobe className="h-5 w-5 text-champagne" />
                {siteInfo.website}
              </li>
            </ul>
          </div>
        </div>

        {/* Global locations */}
        <div className="mt-14 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-3">
          {locations.map((loc) => (
            <div key={loc.region} className="flex gap-3">
              <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-champagne" />
              <div>
                <p className="text-xs font-medium uppercase tracking-label text-mist/50">
                  {loc.region}
                </p>
                <address className="mt-2 not-italic text-[14.5px] leading-relaxed text-mist/80">
                  {loc.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  {loc.note && (
                    <span className="mt-1 block text-[13px] text-mist/55">
                      {loc.note}
                    </span>
                  )}
                </address>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-serif text-xl text-mist">Newsletter</h3>
              <p className="mt-1 text-[15px] text-mist/70">{newsletterLine}</p>
            </div>
            <form
              className="flex w-full max-w-md gap-2"
              aria-label="Newsletter signup"
              action="/contact"
              method="get"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Your email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                placeholder="you@company.com"
                className="w-full rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-[15px] text-mist placeholder:text-mist/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-champagne px-5 py-2.5 text-sm font-semibold text-forest transition-transform hover:-translate-y-0.5"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-mist/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jupiter Research Services. All rights reserved.</p>
          <p className="max-w-xl leading-relaxed">
            Global clinical-trial supply and pharmaceutical services. Availability
            of services may vary by region, regulatory requirements and program
            scope.
          </p>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-mist/50">
          Made with
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-3.5 w-3.5 text-champagne"
            role="img"
            aria-label="love"
          >
            <path d="M12 20s-7-4.35-9.5-8.5C1 8.5 2.5 5 6 5c2 0 3 1.2 6 4 3-2.8 4-4 6-4 3.5 0 5 3.5 3.5 6.5C19 15.65 12 20 12 20Z" />
          </svg>
          by{" "}
          <a
            href="https://bytesplatform.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-champagne underline-offset-4 transition-colors hover:text-mist hover:underline"
          >
            Bytes Platform
          </a>
        </p>
      </div>
    </footer>
  );
}
