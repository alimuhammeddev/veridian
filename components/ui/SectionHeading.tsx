import { Reveal } from "@/components/motion/Reveal";

export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${tone === "light" ? "text-sage" : "text-earth"} ${className}`}>
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  tone = "dark",
  className = "",
  titleClassName = "",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={className}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <Tag
        className={`mt-6 font-serif text-headline text-balance ${tone === "light" ? "text-ivory" : "text-evergreen"} ${titleClassName}`}
      >
        {title}
      </Tag>
    </Reveal>
  );
}
