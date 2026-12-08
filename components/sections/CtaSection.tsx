import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { photos } from "@/lib/images";

/** Full-bleed photographic call to action, reused across pages. */
export function CtaSection({
  eyebrow = "Start a Conversation",
  title = (
    <>
      Let&apos;s Shape a More <em className="text-sage">Sustainable</em> Tomorrow.
    </>
  ),
  text = "Whether you’re developing a sustainability strategy or navigating a complex environmental challenge, Veridian is ready to help.",
  cta = "Start a Conversation",
  href = "/contact",
  image = photos.greenHills,
  imageAlt = "Rolling green hills folding into one another beneath soft light",
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  text?: string;
  cta?: string;
  href?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-evergreen text-ivory" aria-labelledby="cta-title">
      <Parallax className="absolute inset-0" strength={10}>
        <Image src={image} alt={imageAlt} fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 bg-linear-to-r from-evergreen/90 via-evergreen/60 to-evergreen/20" aria-hidden="true" />

      <div className="container-x relative z-10 flex min-h-[78svh] flex-col justify-center py-28 md:py-36">
        <Reveal>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 id="cta-title" className="mt-7 max-w-4xl font-serif text-display text-balance">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <p className="max-w-lg text-lg leading-relaxed text-ivory/80 md:col-span-6">{text}</p>
          <div className="md:col-span-5 md:col-start-8 md:justify-self-end">
            <ButtonLink href={href} variant="solid-light">
              {cta}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
