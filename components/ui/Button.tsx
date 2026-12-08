import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "solid-light" | "solid-dark" | "outline-light" | "outline-dark";

const variants: Record<Variant, string> = {
  // Ivory button for dark/photographic backgrounds
  "solid-light": "bg-ivory text-evergreen hover:bg-white",
  // Forest button for light backgrounds
  "solid-dark": "bg-forest text-ivory hover:bg-evergreen",
  "outline-light": "border border-ivory/45 text-ivory hover:border-ivory hover:bg-ivory/10",
  "outline-dark": "border border-charcoal/25 text-charcoal hover:border-forest hover:text-forest",
};

export const buttonBase =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ease-editorial";

/** Arrow that slides out and back in on hover. */
export function ButtonArrow() {
  return (
    <span className="relative block h-4 w-4 overflow-hidden" aria-hidden="true">
      <ArrowUpRight className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-editorial group-hover:translate-x-full group-hover:-translate-y-full" />
      <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-full translate-y-full transition-transform duration-500 ease-editorial group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid-dark",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={`${buttonBase} ${variants[variant]} ${className}`}>
      <span>{children}</span>
      <ButtonArrow />
    </Link>
  );
}

export function buttonClasses(variant: Variant = "solid-dark", className = "") {
  return `${buttonBase} ${variants[variant]} ${className}`;
}
