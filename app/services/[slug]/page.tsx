import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { CtaSection } from "@/components/sections/CtaSection";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getRelatedServices, getService, getServices } from "@/lib/data/services";
import { getProjects } from "@/lib/data/projects";
import { photos } from "@/lib/images";

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — Veridian`,
      description: service.summary,
      url: `/services/${service.slug}`,
      images: [{ url: service.image.src, alt: service.image.alt }],
    },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = getRelatedServices(service);
  const relatedProjects = getProjects()
    .filter((p) => p.services.includes(service.title))
    .slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={`Service ${service.number}`}
        title={service.title}
        intro={service.summary}
        image={service.image.src}
        imageAlt={service.image.alt}
      >
        <Reveal delay={0.3} className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ivory/70 hover:text-ivory"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All services
          </Link>
        </Reveal>
      </PageHero>

      {/* Overview with sticky aside */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Service overview</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 font-serif text-[clamp(1.6rem,1.25rem+1.2vw,2.5rem)] leading-tight text-evergreen text-pretty first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.5em] first-letter:leading-[0.8] first-letter:text-forest">
                {service.description}
              </p>
            </Reveal>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.2} className="border border-charcoal/10 bg-white/50 p-8 lg:sticky lg:top-28">
              <ServiceIcon name={service.icon} className="h-10 w-10 text-forest" />
              <h2 className="mt-6 font-serif text-2xl text-evergreen">At a glance</h2>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-charcoal/10 pb-4">
                  <dt className="text-charcoal/55">Discipline</dt>
                  <dd className="text-right font-medium text-charcoal">{service.shortTitle}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-charcoal/10 pb-4">
                  <dt className="text-charcoal/55">Methodology</dt>
                  <dd className="text-right font-medium text-charcoal">{service.methodology.length} stages</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-charcoal/55">Typical clients</dt>
                  <dd className="text-right font-medium text-charcoal">Corporate · Public · Institutional</dd>
                </div>
              </dl>
              <ButtonLink href={`/contact?service=${service.slug}`} className="mt-8 w-full">
                Enquire about this service
              </ButtonLink>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Challenges */}
      <section className="bg-ivory-deep/60 py-24 md:py-32" aria-labelledby="challenges-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Challenges addressed"
            title={<span id="challenges-title">The problems we’re asked to solve.</span>}
            className="max-w-3xl"
          />
          <div className="mt-16 grid gap-px bg-charcoal/10 md:grid-cols-3">
            {service.challenges.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1} className="bg-ivory p-8 md:p-10">
                <span className="font-serif text-5xl text-sage">0{i + 1}</span>
                <h3 className="mt-8 font-serif text-2xl text-evergreen">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal/70">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-24 md:py-32" aria-labelledby="method-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our methodology" title={<span id="method-title">How we work.</span>} />
            <ImageReveal className="relative mt-12 aspect-4/5 overflow-hidden">
              <Image
                src={photos.ferns}
                alt="Dense fern fronds in deep green shade"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>
          <ol className="relative lg:col-span-6 lg:col-start-7 lg:pt-24">
            <span className="absolute top-0 bottom-0 left-[1.1rem] w-px bg-charcoal/15 lg:top-24" aria-hidden="true" />
            {service.methodology.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 0.08} className="relative pb-14 pl-16 last:pb-0">
                <span className="absolute top-0 left-0 flex h-9 w-9 items-center justify-center rounded-full border border-forest/30 bg-ivory font-serif text-sm text-forest">
                  {i + 1}
                </span>
                <h3 className="font-serif text-[1.75rem] leading-tight text-evergreen">{m.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-charcoal/70">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Outcomes */}
      <section className="grain relative overflow-hidden bg-forest py-24 text-ivory md:py-32" aria-labelledby="outcomes-title">
        <div className="container-x relative z-10 grid gap-14 lg:grid-cols-12">
          <SectionHeading
            eyebrow="Expected outcomes"
            title={<span id="outcomes-title">What changes when we’re done.</span>}
            tone="light"
            className="lg:col-span-5"
          />
          <ul className="grid gap-px bg-ivory/10 sm:grid-cols-2 lg:col-span-7">
            {service.outcomes.map((o, i) => (
              <Reveal as="li" key={o} delay={i * 0.08} className="flex gap-4 bg-forest p-8">
                <Check className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
                <span className="font-serif text-xl leading-snug">{o}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Related projects (if any) */}
      {relatedProjects.length > 0 && (
        <section className="py-24 md:py-32" aria-labelledby="svc-projects-title">
          <div className="container-x">
            <SectionHeading eyebrow="In practice" title={<span id="svc-projects-title">Related case studies.</span>} />
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              {relatedProjects.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.1}>
                  <Link href={`/projects/${p.slug}`} className="group grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={p.image.src}
                        alt={p.image.alt}
                        fill
                        sizes="(min-width: 768px) 20vw, 100vw"
                        className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="eyebrow text-[0.62rem] text-earth">{p.category}</p>
                      <h3 className="mt-2 font-serif text-2xl text-evergreen">{p.title}</h3>
                      <p className="mt-2 text-sm text-charcoal/60">{p.location}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest">
                        View case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-xs text-charcoal/50">Illustrative, fictional case studies.</p>
          </div>
        </section>
      )}

      {/* Related services */}
      <section className="bg-ivory-deep/60 py-24 md:py-32" aria-labelledby="related-services-title">
        <div className="container-x">
          <SectionHeading eyebrow="Related services" title={<span id="related-services-title">Often combined with.</span>} />
          <ul className="mt-14 grid gap-px bg-charcoal/10 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={i * 0.08} className="bg-ivory">
                <Link href={`/services/${r.slug}`} className="group relative flex h-full flex-col overflow-hidden p-8 md:p-10">
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-forest transition-transform duration-700 ease-editorial group-hover:scale-y-100" aria-hidden="true" />
                  <ServiceIcon name={r.icon} className="relative h-8 w-8 text-forest transition-colors duration-500 group-hover:text-sage" />
                  <h3 className="relative mt-10 font-serif text-2xl text-evergreen transition-colors duration-500 group-hover:text-ivory">{r.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-charcoal/65 transition-colors duration-500 group-hover:text-ivory/75">
                    {r.summary}
                  </p>
                  <span className="relative mt-6 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest transition-colors duration-500 group-hover:text-ivory">
                    Learn more <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        eyebrow={`Discuss ${service.shortTitle.toLowerCase()}`}
        title={
          <>
            Let&apos;s talk about your <em className="text-sage">{service.shortTitle.toLowerCase()}</em> needs.
          </>
        }
        text="Share a little about your organisation and the challenge in front of you. A specialist from this practice will respond personally."
        cta="Contact Our Team"
        href={`/contact?service=${service.slug}`}
        image={photos.fogCanopy}
        imageAlt="Fog drifting over a dense evergreen forest canopy"
      />
    </>
  );
}
