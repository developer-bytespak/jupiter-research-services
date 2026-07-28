"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { navigation, siteInfo } from "@/data/siteData";
import Logo from "./Logo";
import { Button } from "./Button";
import { IconPhone, IconMail } from "./Icons";

type Props = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

export default function MobileMenu({ open, onClose, pathname }: Props) {
  const reduce = useReducedMotion();
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[70] flex flex-col bg-mist lg:hidden"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-aurora absolute inset-0 -z-10 opacity-70" />
          <div className="flex items-center justify-between px-6 pt-5">
            <Logo onNavigate={onClose} />
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70 text-forest"
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav
            className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6 py-6"
            aria-label="Mobile primary"
          >
            {navigation.map((item, i) => {
              const active = pathname === item.href;
              const hasChildren = !!item.children?.length;
              const isExpanded = expanded === item.label;
              return (
                <motion.div
                  key={item.href}
                  initial={reduce ? {} : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.08, duration: 0.4 }}
                  className="border-b border-line"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`flex-1 py-3.5 font-serif text-[26px] transition-colors ${
                        active ? "text-champagne" : "text-forest"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {hasChildren ? (
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded(isExpanded ? null : item.label)
                        }
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-muted"
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          className={`transition-transform duration-300 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        >
                          <path
                            d="m6 9 6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    ) : (
                      <span className="pr-1 text-xs font-sans uppercase tracking-label text-muted">
                        0{i + 1}
                      </span>
                    )}
                  </div>
                  {hasChildren && isExpanded && (
                    <ul className="pb-4 pl-1">
                      {item.children!.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            className="block py-2 text-[15px] text-muted transition-colors hover:text-forest"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              );
            })}
          </nav>

          <div className="space-y-4 px-6 pb-8">
            <Button href="/contact" size="lg" className="w-full" onClick={onClose}>
              Contact Us
            </Button>
            <div className="grid grid-cols-1 gap-2 text-sm">
              <a
                href={`tel:${siteInfo.phoneHref}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white/70 px-4 py-3 text-forest"
              >
                <IconPhone className="h-5 w-5 text-champagne" />
                Call {siteInfo.phone}
              </a>
              <a
                href={`mailto:${siteInfo.email}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white/70 px-4 py-3 text-forest"
              >
                <IconMail className="h-5 w-5 text-champagne" />
                {siteInfo.email}
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
