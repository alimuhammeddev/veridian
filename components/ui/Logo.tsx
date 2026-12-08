import Link from "next/link";

/** Veridian wordmark: a leaf-vein monogram paired with spaced serif capitals. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="15.25" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
      <path
        d="M9 9.5 16 24l7-14.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 24V13.2M16 17.2l-3-2.6M16 20.2l3-2.6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onNavigate={onNavigate}
      aria-label="Veridian — home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <LogoMark className="h-8 w-8 transition-transform duration-700 ease-editorial group-hover:rotate-[18deg]" />
      <span className="font-serif text-[1.35rem] leading-none tracking-[0.32em]">VERIDIAN</span>
    </Link>
  );
}
