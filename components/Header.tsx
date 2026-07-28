"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, siteInfo } from "@/data/siteData";
import Logo from "./Logo";
import { Button } from "./Button";
import MobileMenu from "./MobileMenu";
import { IconPhone } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let cover = false;
      document.querySelectorAll<HTMLElement>("[data-immersive]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 80 && r.bottom >= 140) cover = true;
      });
      setHidden(cover);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Close any open dropdown when the route changes.
  useEffect(() => setOpenDropdown(null), [pathname]);

  const openMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 140);
  };

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 transition-all duration-500 ease-smooth sm:pt-4 ${
          hidden
            ? "pointer-events-none -translate-y-[160%] opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <div
          className={`flex w-full max-w-[1200px] items-center justify-between gap-4 rounded-full border border-[rgba(12,46,78,0.1)] bg-[rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-500 ease-smooth ${
            scrolled
              ? "px-4 py-2 shadow-[0_16px_40px_-24px_rgba(12,46,78,0.45)] sm:px-5"
              : "px-4 py-3 shadow-[0_10px_30px_-24px_rgba(12,46,78,0.35)] sm:px-6"
          }`}
        >
          <Logo compact={scrolled} />

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navigation.map((item) => {
              const active = isActive(item.href);
              const hasChildren = !!item.children?.length;
              const isOpen = openDropdown === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors duration-300 ${
                      active ? "text-forest" : "text-muted hover:text-forest"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        className="absolute inset-x-3.5 -bottom-0.5 h-px bg-champagne"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => openMenu(item.label)}
                  onMouseLeave={scheduleClose}
                  onFocus={() => openMenu(item.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node))
                      scheduleClose();
                  }}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={`relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors duration-300 ${
                      active ? "text-forest" : "text-muted hover:text-forest"
                    }`}
                  >
                    {item.label}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        d="m6 9 6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {active && (
                      <span
                        className="absolute inset-x-3.5 -bottom-0.5 h-px bg-champagne"
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  <div
                    className={`absolute left-0 top-full pt-3 transition-all duration-200 ${
                      isOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <ul
                      className="min-w-[264px] rounded-2xl border border-line bg-white/95 p-2 shadow-lift backdrop-blur-xl"
                      role="menu"
                      aria-label={item.label}
                    >
                      {item.children!.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <li key={child.href} role="none">
                            <Link
                              href={child.href}
                              role="menuitem"
                              aria-current={childActive ? "page" : undefined}
                              className={`block rounded-xl px-3.5 py-2.5 text-[14px] transition-colors ${
                                childActive
                                  ? "bg-forest/5 text-forest"
                                  : "text-muted hover:bg-forest/5 hover:text-forest"
                              }`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${siteInfo.phoneHref}`}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-forest transition-colors hover:text-terracotta xl:flex"
            >
              <IconPhone className="h-4 w-4 text-champagne" />
              {siteInfo.phone}
            </a>
            <Button href="/contact" size="sm" className="hidden sm:inline-flex">
              Contact Us
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70 text-forest transition-colors hover:border-champagne lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
