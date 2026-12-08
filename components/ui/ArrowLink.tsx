import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Editorial text link with an underline that draws in on hover. */
export function ArrowLink({
  href,
  children,
  className = "",
  tone = "dark",
  ariaLabel,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
  ariaLabel?: string;
}) {
  const color = tone === "light" ? "text-ivory" : "text-forest";
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={`group inline-flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] ${color} ${className}`}
    >
      <span className="relative pb-1">
        {children}
        <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-[0.35] bg-current transition-transform duration-500 ease-editorial group-hover:scale-x-100" />
      </span>
      <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-editorial group-hover:translate-x-1.5" aria-hidden="true" />
    </Link>
  );
}
