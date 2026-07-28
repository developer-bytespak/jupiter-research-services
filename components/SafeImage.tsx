"use client";

import Image from "next/image";
import { useState } from "react";
import { IconHome, IconLeaf, IconHeart, IconBed } from "./Icons";

type Variant = "home" | "leaf" | "heart" | "bed";

const icons = { home: IconHome, leaf: IconLeaf, heart: IconHeart, bed: IconBed };

const gradients: Record<Variant, string> = {
  home: "from-[#e2ecf5] via-[#eef4f9] to-[#d6e6f1]",
  leaf: "from-[#e0eef0] via-[#eef4f9] to-[#d7ecec]",
  heart: "from-[#e4eef6] via-[#eef4f9] to-[#dbe9f3]",
  bed: "from-[#dde9f2] via-[#eef4f9] to-[#e0edf1]",
};

/**
 * SafeImage renders a real photo via next/image and gracefully falls back to a
 * warm gradient placeholder (line icon + label + subtle watermark) if the file
 * is missing or fails to load — never a broken image icon.
 *
 * Drop real photos at the given `src` path in /public to replace placeholders.
 */
export default function SafeImage({
  src,
  alt,
  label,
  variant = "home",
  fill = true,
  width,
  height,
  sizes,
  className = "",
  imgClassName = "",
  priority = false,
  objectPosition = "center",
}: {
  src?: string;
  alt: string;
  label?: string;
  variant?: Variant;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  objectPosition?: string;
}) {
  const [failed, setFailed] = useState(false);
  const Icon = icons[variant];
  const showFallback = !src || failed;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {showFallback ? (
        <div
          role="img"
          aria-label={alt}
          className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${gradients[variant]}`}
        >
          <div className="pointer-events-none absolute -left-8 -top-10 h-40 w-40 rounded-full bg-sage/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 -right-6 h-44 w-44 rounded-full bg-champagne/20 blur-3xl" />
          <div className="relative z-10 flex flex-col items-center gap-3 px-5 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/70 bg-white/70 text-forest shadow-sm">
              <Icon className="h-7 w-7" />
            </span>
            {label && (
              <span className="max-w-[18ch] font-serif text-base text-forest/80">
                {label}
              </span>
            )}
            <span className="text-[10px] font-medium uppercase tracking-label text-forest/40">
              Jupiter Research Services
            </span>
          </div>
        </div>
      ) : fill ? (
        <Image
          src={src as string}
          alt={alt}
          fill
          sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
          priority={priority}
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`object-cover ${imgClassName}`}
        />
      ) : (
        <Image
          src={src as string}
          alt={alt}
          width={width ?? 800}
          height={height ?? 1000}
          priority={priority}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
