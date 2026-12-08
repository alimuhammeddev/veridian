import type { Metadata } from "next";
import Image from "next/image";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { CtaSection } from "@/components/sections/CtaSection";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { getTeam } from "@/lib/data/team";
import { photos } from "@/lib/images";
import { approach, clientSectors, values } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Veridian is an independent environmental consultancy combining scientific rigour with commercial insight. Discover our story, mission, values and team.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Veridian", url: "/about", images: [{ url: photos.alpineValley }] },
};

export default function AboutPage() {
  const team = getTeam();

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Independent thinking for a <em className="text-sage">living planet.</em>
          </>
        }
        intro="We are scientists, engineers, economists and strategists united by one conviction: that environmental progress and organisational success are not in conflict — they are intertwined."
        image={photos.alpineValley}
        imageAlt="Snow-capped mountains rising above a broad forested valley"
        size="lg"
      />

      {/* Introduction statement */}
      <section className="py-24 md:py-36">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <Eyebrow>Who we are</Eyebrow>
          </Reveal>
          <div className="lg:col-span-9">
            <Reveal>
              <p className="font-serif text-[clamp(1.75rem,1.3rem+1.6vw,3rem)] leading-[1.2] text-evergreen text-balance">
                Veridian helps organisations understand their relationship with the natural world — and act on it with
                clarity, ambition and integrity. <span className="text-charcoal/45">Our work spans strategy, assessment,
                compliance and transition, for clients who want sustainability to be measurable, not merely visible.</span>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-16 flex flex-wrap gap-2">
                {clientSectors.map((s) => (
                  <li key={s} className="rounded-full border border-charcoal/15 px-4 py-2 text-sm text-charcoal/70">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="bg-ivory-deep/60 py-24 md:py-36" aria-labelledby="story-title">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our Story" title={<span id="story-title">Founded in the field, built for the boardroom.</span>} />
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-charcoal/75">
                <p>
                  Veridian began with a small team of field ecologists who kept seeing the same pattern: good projects
                  were delayed, and good intentions stalled, because environmental insight arrived too late and spoke
                  the wrong language.
                </p>
                <p>
                  So we set out to build a different kind of consultancy — one that brings scientific depth into the
                  rooms where strategy is decided, and translates evidence into decisions that leadership teams can
                  act on with confidence.
                </p>
                <p>
                  Today we advise corporations, public bodies and institutions across sectors and continents, yet our
                  founding principle is unchanged: start with the evidence, and never lose sight of the landscape.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="relative lg:col-span-6 lg:col-start-7">
            <ImageReveal className="relative aspect-4/5 overflow-hidden">
              <Parallax className="h-full w-full" strength={8}>
                <Image
                  src={photos.forestPath}
                  alt="A sunlit footpath leading through a tall green forest"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </Parallax>
            </ImageReveal>
            <Reveal delay={0.3} className="absolute -bottom-10 -left-4 max-w-xs bg-forest p-8 text-ivory md:-left-12">
              <p className="font-serif text-2xl leading-snug italic">“Start with the evidence. Never lose sight of the landscape.”</p>
              <p className="eyebrow mt-4 text-[0.62rem] text-sage">Our founding principle</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="grain relative overflow-hidden bg-evergreen py-24 text-ivory md:py-36" aria-label="Mission and vision">
        <div className="container-x relative z-10">
        <div className="grid border-y border-ivory/10 md:grid-cols-2">
          {[
            {
              label: "Our Mission",
              text: "To equip organisations with the environmental intelligence, strategy and support they need to reduce their impact and create lasting value for people and planet.",
            },
            {
              label: "Our Vision",
              text: "A world in which every significant decision — in business and government alike — accounts fully for its consequences for the natural world.",
            },
          ].map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 0.15}
              className={`py-10 md:py-14 ${i === 1 ? "border-t border-ivory/10 md:border-t-0 md:border-l md:pl-14" : "md:pr-14"}`}
            >
              <Eyebrow tone="light">{item.label}</Eyebrow>
              <p className="mt-8 font-serif text-[clamp(1.6rem,1.2rem+1.3vw,2.6rem)] leading-[1.2] text-balance">{item.text}</p>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-36" aria-labelledby="values-title">
        <div className="container-x">
          <SectionHeading eyebrow="Core Values" title={<span id="values-title">The principles behind every recommendation.</span>} className="max-w-3xl" />
          <ol className="mt-16 grid border-t border-charcoal/15 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 0.08}
                className={`border-b border-charcoal/15 py-10 md:px-8 lg:border-b-0 ${i > 0 ? "lg:border-l" : "lg:pl-0"} ${i % 2 === 1 ? "md:border-l" : "md:pl-0"}`}
              >
                <span className="font-serif text-5xl text-sage">0{i + 1}</span>
                <h3 className="mt-6 font-serif text-2xl text-evergreen">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal/70">{v.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-ivory-deep/60 py-24 md:py-36" aria-labelledby="about-approach-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <SectionHeading
              eyebrow="Our Approach"
              title={<span id="about-approach-title">Consulting that stays until the work is done.</span>}
            />
            <Reveal delay={0.1}>
              <p className="mt-8 text-lg leading-relaxed text-charcoal/75">
                We do not hand over a report and walk away. Our teams work alongside yours — from the first baseline to
                the final measurement — so knowledge stays within your organisation.
              </p>
            </Reveal>
            <ImageReveal className="relative mt-10 hidden aspect-3/2 overflow-hidden lg:block">
              <Image
                src={photos.seedlingPlanting}
                alt="A hand planting young seedlings into a tray of soil"
                fill
                sizes="40vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>
          <ol className="space-y-px lg:col-span-6 lg:col-start-7">
            {approach.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 0.05} className="border-t border-charcoal/15 py-10">
                <div className="flex items-baseline gap-6">
                  <span className="font-serif text-xl text-earth">{step.number}</span>
                  <div>
                    <h3 className="font-serif text-3xl text-evergreen">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-charcoal/75">{step.text}</p>
                    <p className="mt-4 text-xs tracking-wide text-earth">{step.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 md:py-36" aria-labelledby="team-title">
        <div className="container-x">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Our People" title={<span id="team-title">The team behind the work.</span>} />
            <Reveal delay={0.1} className="max-w-sm">
              <p className="text-charcoal/70">Profiles shown are fictional and used for demonstration purposes.</p>
              <ArrowLink href="/contact" className="mt-4">
                Work with us
              </ArrowLink>
            </Reveal>
          </div>
          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal as="li" key={m.id} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:mt-16" : ""}>
                <figure className="group">
                  <div className="relative aspect-4/5 overflow-hidden bg-ivory-deep">
                    <Image
                      src={m.image.src}
                      alt={m.image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover grayscale-70 transition-[filter,transform] duration-[1.2s] ease-editorial group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                  </div>
                  <figcaption className="mt-6">
                    <h3 className="font-serif text-2xl text-evergreen">{m.name}</h3>
                    <p className="eyebrow mt-2 text-[0.62rem] text-earth">{m.role}</p>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-charcoal/70">{m.bio}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        eyebrow="Join the conversation"
        title={
          <>
            Ready to turn ambition into <em className="text-sage">evidence?</em>
          </>
        }
        text="Tell us about the challenge you’re facing. We’ll bring the right specialists to the first conversation."
        cta="Let's Work Together"
        image={photos.pineSunset}
        imageAlt="Pine trees silhouetted against mountains at sunset"
      />
    </>
  );
}
