import Image from "next/image";
import Link from "next/link";
import { siteInfo } from "@/data/siteData";

/**
 * JRS brand logo. Uses the client-provided horizontal logo file
 * (public/logo.png, 316×93, transparent) unaltered — sizing is handled purely
 * through CSS. On dark surfaces (`inverted`) the logo sits on a white chip so
 * the blue wordmark keeps full contrast and clarity.
 */
export default function Logo({
  compact = false,
  onNavigate,
  inverted = false,
}: {
  compact?: boolean;
  onNavigate?: () => void;
  inverted?: boolean;
}) {
  const img = (
    <Image
      src="/logo.png"
      alt={`${siteInfo.name} — ${siteInfo.tagline}`}
      width={316}
      height={93}
      priority
      className={`w-auto transition-all duration-500 ease-smooth ${
        compact ? "h-8 sm:h-9" : "h-9 sm:h-11"
      }`}
    />
  );

  return (
    <Link
      href="/"
      onClick={onNavigate}
      className="flex items-center transition-transform duration-300 ease-smooth hover:scale-[1.01]"
      aria-label={`${siteInfo.name} — home`}
    >
      {inverted ? (
        <span className="inline-flex items-center rounded-2xl bg-white px-3.5 py-2.5 shadow-soft">
          {img}
        </span>
      ) : (
        img
      )}
    </Link>
  );
}
