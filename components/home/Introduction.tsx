import Image from "next/image";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { photos } from "@/lib/images";

const details = [
  { label: "Independent", text: "Advice free from technology or vendor ties" },
  { label: "Multidisciplinary", text: "Scientists, engineers, economists and strategists" },
  { label: "International", text: "Projects across public and private sectors" },
];

export function Introduction() {
  return (
    <section id="introduction" className="relative scroll-mt-20 overflow-hidden py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Image composition */}
        <div className="relative lg:col-span-6">
          <ImageReveal className="relative aspect-4/5 w-full overflow-hidden md:w-[88%]">
            <Parallax className="h-full w-full" strength={8}>
              <Image
                src={photos.forestLight}
                alt="Early sunlight filtering through a tall pine forest"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </Parallax>
          </ImageReveal>
          <ImageReveal
            delay={0.3}
            className="absolute -bottom-12 right-0 aspect-square w-[46%] overflow-hidden border-10 border-ivory md:-bottom-16 md:w-[42%]"
          >
            <Image
              src={photos.handsSeedling}
              alt="Cupped hands holding a small green seedling and soil"
              fill
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="object-cover"
            />
          </ImageReveal>
          <Reveal delay={0.4}>
            <p className="mt-4 max-w-[48%] text-xs leading-relaxed text-charcoal/55">
              <span className="eyebrow mr-2 text-[0.6rem] text-earth">Fig. 01</span>
              Temperate forest at first light — the systems we work to protect.
            </p>
          </Reveal>
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-center pt-10 lg:col-span-5 lg:col-start-8 lg:pt-0">
          <Reveal>
            <Eyebrow>About Veridian</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-headline text-evergreen text-balance">
              Better Decisions. <em className="text-forest/80">A Better Planet.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg leading-relaxed text-charcoal/80">
              Veridian is an environmental consultancy for organisations that want to lead, not follow. We bring
              together scientific rigour and commercial insight to help corporations, governments and institutions
              understand their environmental impact — and turn it into a strategic advantage.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <blockquote className="mt-10 border-l border-sage pl-6 font-serif text-2xl leading-snug text-forest italic">
              “Sustainability is not a cost of doing business. Done well, it is how good businesses are built.”
            </blockquote>
          </Reveal>
          <Reveal delay={0.3}>
            <ArrowLink href="/about" className="mt-10">
              Discover our story
            </ArrowLink>
          </Reveal>

          <Reveal delay={0.35}>
            <dl className="mt-14 grid gap-6 border-t border-charcoal/10 pt-8 sm:grid-cols-3">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="eyebrow text-[0.62rem] text-earth">{d.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-charcoal/70">{d.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
