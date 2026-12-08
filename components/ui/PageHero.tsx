import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "./SectionHeading";

/** Photographic hero used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
  size = "md",
  objectPosition = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
  size?: "md" | "lg";
  objectPosition?: string;
}) {
  return (
    <section
      className={`grain relative flex items-end overflow-hidden bg-evergreen text-ivory ${
        size === "lg" ? "min-h-[88svh]" : "min-h-[72svh] md:min-h-[78svh]"
      }`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        sizes="100vw"
        className="animate-ken-burns object-cover"
        style={{ objectPosition }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-evergreen/70 via-evergreen/30 to-evergreen/90" aria-hidden="true" />
      <div className="absolute inset-0 bg-linear-to-r from-evergreen/60 to-transparent" aria-hidden="true" />

      <div className="container-x relative z-10 pt-40 pb-14 md:pb-20">
        <Reveal>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-7 max-w-5xl font-serif text-display text-balance">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.2}>
            <div className="mt-8 grid gap-8 md:grid-cols-12">
              <p className="text-lg leading-relaxed text-ivory/80 md:col-span-7 md:col-start-6 lg:col-span-5 lg:col-start-8">
                {intro}
              </p>
            </div>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
