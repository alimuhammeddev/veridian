import { Info } from "lucide-react";

/** Clearly flags fictional case studies and sample metrics as demonstration content. */
export function IllustrativeNote({
  children = "Illustrative case study. Clients, figures and outcomes are fictional demonstration content, not verified results.",
  tone = "dark",
  className = "",
}: {
  children?: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={`flex items-start gap-2.5 text-xs leading-relaxed ${
        tone === "light" ? "text-ivory/65" : "text-charcoal/60"
      } ${className}`}
    >
      <Info className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
