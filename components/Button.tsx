import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-smooth focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60";

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-[15px]",
  lg: "px-8 py-4 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "cta-shine bg-[linear-gradient(135deg,#0c2e4e,#12557e)] text-mist shadow-soft border border-[rgba(47,168,160,0.45)] hover:shadow-lift hover:ring-1 hover:ring-champagne/60 hover:-translate-y-0.5",
  secondary:
    "border border-line bg-white/70 text-forest hover:border-royal hover:bg-white",
  ghost: "text-forest hover:text-royal",
  gold: "cta-shine bg-champagne text-forest shadow-soft hover:bg-[#268f88] hover:text-mist hover:shadow-lift hover:-translate-y-0.5",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
};

function Arrow() {
  return (
    <svg
      className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-1"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 10h11M11 5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
  ...rest
}: CommonProps & {
  href: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  if (isExternal) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
        {arrow && <Arrow />}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function ButtonAction({
  children,
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  return (
    <button className={cls} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

export default Button;
