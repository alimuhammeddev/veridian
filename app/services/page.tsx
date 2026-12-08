import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { CtaSection } from "@/components/sections/CtaSection";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getService, serviceGroups } from "@/lib/data/services";
import { photos } from "@/lib/images";
import type { Service } from "@/lib/types";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Environmental consulting, sustainability strategy, impact assessment, climate risk, ESG, compliance, renewable energy and resource efficiency services from Veridian.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Veridian Services", url: "/services", images: [{ url: photos.canopyBelow }] },
};

export default function ServicesPage() {
  // Alternate image/text sides continuously across all groups.
  const order: string[] = serviceGroups.flatMap((g) => [...g.services]);

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Integrated expertise across the <em className="text-sage">environmental agenda.</em>
          </>
        }
        intro="From the first baseline study to the final assurance statement, our disciplines connect — so strategy is informed by evidence, and evidence leads to action."
        image={photos.canopyBelow}
        imageAlt="Looking up through a ring of tall tree trunks towards the forest canopy"
      />

      {/* Index of service categories */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>How we can help</Eyebrow>
            <p className="mt-6 font-serif text-[clamp(1.6rem,1.3rem+1vw,2.4rem)] leading-tight text-evergreen text-balance">
              Eight services, organised around the three things every environmental programme needs.
            </p>
          </Reveal>
          <nav aria-label="Service categories" className="lg:col-span-6 lg:col-start-7">
            <ol className="divide-y divide-charcoal/10 border-y border-charcoal/10">
              {serviceGroups.map((g, i) => (
                <Reveal as="li" key={g.id} delay={i * 0.08}>
                  <a href={`#${g.id}`} className="group flex items-start gap-6 py-6">
                    <span className="font-serif text-lg text-earth">0{i + 1}</span>
                    <span className="flex-1">
                      <span className="block font-serif text-2xl text-evergreen transition-colors group-hover:text-forest">
                        {g.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-charcoal/65">{g.text}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-5 w-5 rotate-90 text-forest transition-transform duration-500 group-hover:translate-y-1" aria-hidden="true" />
                  </a>
                </Reveal>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {serviceGroups.map((group, gi) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-title`}
          className={`scroll-mt-24 py-20 md:py-28 ${gi % 2 === 0 ? "bg-ivory-deep/60" : ""}`}
        >
          <div className="container-x">
            <Reveal className="flex flex-col gap-4 border-b border-charcoal/15 pb-8 md:flex-row md:items-end md:justify-between">
              <h2 id={`${group.id}-title`} className="font-serif text-headline text-evergreen">
                {group.title}
              </h2>
              <p className="max-w-md text-charcoal/65">{group.text}</p>
            </Reveal>

            <div className="mt-16 space-y-24 md:space-y-32">
              {group.services
                .map((slug) => getService(slug))
                .filter((s): s is Service => Boolean(s))
                .map((s) => {
                  const flip = order.indexOf(s.slug) % 2 === 1;
                  return (
                    <article key={s.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                      <div className={`lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                        <Link href={`/services/${s.slug}`} className="group block" tabIndex={-1} aria-hidden="true">
                          <ImageReveal className="relative aspect-4/3 overflow-hidden">
                            <Image
                              src={s.image.src}
                              alt={s.image.alt}
                              fill
                              sizes="(min-width: 1024px) 50vw, 100vw"
                              className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.04]"
                            />
                          </ImageReveal>
                        </Link>
                      </div>
                      <Reveal className={`lg:col-span-5 ${flip ? "lg:order-1" : "lg:col-start-8"}`}>
                        <div className="flex items-center gap-4">
                          <span className="font-serif text-lg text-earth">{s.number}</span>
                          <span className="h-px w-10 bg-charcoal/20" aria-hidden="true" />
                          <ServiceIcon name={s.icon} className="h-7 w-7 text-forest" />
                        </div>
                        <h3 className="mt-6 font-serif text-[clamp(2rem,1.5rem+1.5vw,3rem)] leading-[1.05] text-evergreen">
                          {s.title}
                        </h3>
                        <p className="mt-5 text-lg leading-relaxed text-charcoal/75">{s.summary}</p>
                        <ul className="mt-6 space-y-2 text-sm text-charcoal/70">
                          {s.outcomes.slice(0, 3).map((o) => (
                            <li key={o} className="flex gap-3">
                              <span className="mt-2 h-px w-4 shrink-0 bg-earth" aria-hidden="true" />
                              {o}
                            </li>
                          ))}
                        </ul>
                        <ArrowLink href={`/services/${s.slug}`} className="mt-8" ariaLabel={`Explore ${s.title}`}>
                          Explore service
                        </ArrowLink>
                      </Reveal>
                    </article>
                  );
                })}
            </div>
          </div>
        </section>
      ))}

      <CtaSection
        eyebrow="Make an enquiry"
        title={
          <>
            Not sure where to <em className="text-sage">start?</em>
          </>
        }
        text="Many engagements begin with a single question. Share yours and we’ll recommend the right combination of expertise."
        cta="Make an Enquiry"
        image={photos.lonelyTree}
        imageAlt="A solitary broad tree standing in an open green meadow beneath a blue sky"
      />
    </>
  );
}
