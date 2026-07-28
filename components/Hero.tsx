"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "./Button";
import { heroPanels, siteInfo } from "@/data/siteData";

const AUTO_MS = 7000;

export default function Hero() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % heroPanels.length),
      AUTO_MS,
    );
    return () => clearInterval(id);
  }, [reduce, active]);

  const panel = heroPanels[active];

  return (
    <section className="hero-aurora grain relative overflow-hidden">
      <div className="aurora-animate pointer-events-none absolute inset-0 -z-0 opacity-70" />
      <div className="container-x relative z-10 grid gap-12 pb-16 pt-32 sm:pb-24 sm:pt-40 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pt-44">
        {/* Left — active message */}
        <div>
          <span className="label-eyebrow">
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            {siteInfo.tagline}
          </span>

          <div className="mt-6 min-h-[13.5rem] sm:min-h-[15rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="heading-serif text-[clamp(2.3rem,5vw,4.25rem)]">
                  {panel.title}
                </h1>
                {panel.body.slice(0, 1).map((p) => (
                  <p key={p} className="body-text mt-5 max-w-xl">
                    {p}
                  </p>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {panel.cta && (
              <Button href={panel.cta.href} size="lg" arrow>
                {panel.cta.label}
              </Button>
            )}
            <Button href="/services" variant="secondary" size="lg">
              What We Do
            </Button>
          </div>
        </div>

        {/* Right — the four message tabs */}
        <div className="lg:pl-6">
          <p className="label-eyebrow mb-4">Our promise to partners</p>
          <ul className="space-y-2" role="tablist" aria-label="Highlights">
            {heroPanels.map((p, i) => {
              const isActive = i === active;
              return (
                <li key={p.tab}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(i)}
                    className={`group relative w-full overflow-hidden rounded-2xl border px-5 py-4 text-left transition-all duration-400 ease-smooth ${
                      isActive
                        ? "border-champagne/50 bg-white shadow-soft"
                        : "border-line bg-white/60 hover:border-champagne/40 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-serif text-lg tabular-nums transition-colors ${
                          isActive ? "text-champagne" : "text-muted"
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <span
                        className={`text-[15px] font-medium transition-colors ${
                          isActive ? "text-forest" : "text-muted group-hover:text-forest"
                        }`}
                      >
                        {p.tab}
                      </span>
                    </div>
                    {isActive && !reduce && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-champagne"
                      >
                        <span
                          key={active}
                          className="carousel-progress-fill block h-full w-full bg-forest/40"
                          style={{ animationDuration: `${AUTO_MS}ms` }}
                        />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
