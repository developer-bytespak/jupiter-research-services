import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="hero-aurora grain relative flex min-h-[80vh] items-center overflow-hidden">
      <div className="container-x relative z-10 text-center">
        <span className="label-eyebrow justify-center">
          <span className="h-px w-8 bg-champagne" aria-hidden="true" />
          Page Not Found
        </span>
        <h1 className="heading-serif mx-auto mt-6 max-w-2xl text-[clamp(2.5rem,7vw,5rem)]">
          Let&apos;s guide you back home.
        </h1>
        <p className="body-text mx-auto mt-5 max-w-lg">
          The page you&apos;re looking for isn&apos;t here — but our team is
          always ready to help you find the right next step.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg" arrow>
            Return Home
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
