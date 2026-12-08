import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { CtaSection } from "@/components/sections/CtaSection";
import { IllustrativeNote } from "@/components/ui/IllustrativeNote";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { getProject, getProjects, getRelatedProjects } from "@/lib/data/projects";
import { getServices } from "@/lib/data/services";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — Veridian`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      images: [{ url: project.image.src, alt: project.image.alt }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const idx = all.findIndex((p) => p.slug === project.slug);
  const next = all[(idx + 1) % all.length];
  const related = getRelatedProjects(project);
  const serviceLinks = getServices().filter((s) => project.services.includes(s.title));

  const facts = [
    { label: "Client industry", value: project.industry },
    { label: "Location", value: project.location },
    { label: "Year", value: project.year },
    { label: "Duration", value: project.duration },
  ];

  return (
    <>
      {/* Hero */}
      <section className="grain relative flex min-h-[92svh] items-end overflow-hidden bg-evergreen text-ivory">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          preload
          sizes="100vw"
          className="animate-ken-burns object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-evergreen via-evergreen/40 to-evergreen/50" aria-hidden="true" />
        <div className="container-x relative z-10 pt-40 pb-14 md:pb-20">
          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ivory/70 hover:text-ivory"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mt-10 text-sage">Case Study · {project.category}</p>
            <h1 className="mt-6 max-w-5xl font-serif text-display text-balance">{project.title}</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-ivory/20 pt-8 md:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="eyebrow text-[0.6rem] text-ivory/55">{f.label}</dt>
                  <dd className="mt-2 text-sm text-ivory md:text-base">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <div className="border-b border-charcoal/10 bg-ivory-deep/70">
        <div className="container-x py-4">
          <IllustrativeNote />
        </div>
      </div>

      {/* Overview */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Reveal>
              <Eyebrow>Project overview</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="sr-only">Project overview</h2>
              <p className="eyebrow mt-10 text-[0.6rem] text-charcoal/50">Services delivered</p>
              <ul className="mt-4 space-y-2">
                {serviceLinks.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-sm text-forest underline decoration-sage underline-offset-4 hover:decoration-forest">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="lg:col-span-8 lg:col-start-5">
            <Reveal>
              <p className="font-serif text-[clamp(1.5rem,1.2rem+1.1vw,2.3rem)] leading-[1.3] text-evergreen text-pretty">
                {project.overview}
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-16 border-l-2 border-sage pl-6 md:pl-10">
              <h2 className="eyebrow text-earth">The challenge</h2>
              <p className="mt-5 text-lg leading-relaxed text-charcoal/80">{project.challenge}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Strategy & Implementation */}
      <section className="bg-ivory-deep/60 py-24 md:py-32" aria-label="Strategy and implementation">
        <div className="container-x grid gap-16 md:grid-cols-2 lg:gap-24">
          {[
            { title: "Strategy", items: project.strategy, kicker: "How we framed the problem" },
            { title: "Implementation", items: project.implementation, kicker: "How the work was delivered" },
          ].map((col, ci) => (
            <div key={col.title}>
              <Reveal delay={ci * 0.1}>
                <p className="eyebrow text-earth">{col.kicker}</p>
                <h2 className="mt-4 font-serif text-headline text-evergreen">{col.title}</h2>
              </Reveal>
              <ol className="mt-10 space-y-0">
                {col.items.map((item, i) => (
                  <Reveal as="li" key={item} delay={ci * 0.1 + i * 0.06} className="flex gap-6 border-t border-charcoal/10 py-6">
                    <span className="font-serif text-lg text-sage">{String(i + 1).padStart(2, "0")}</span>
                    <span className="leading-relaxed text-charcoal/80">{item}</span>
                  </Reveal>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 md:py-32" aria-labelledby="gallery-title">
        <div className="container-x">
          <SectionHeading eyebrow="Project gallery" title={<span id="gallery-title">On the ground.</span>} className="mb-14" />
          <ProjectGallery images={project.gallery} title={project.title} />
        </div>
      </section>

      {/* Outcomes */}
      <section className="grain relative overflow-hidden bg-evergreen py-24 text-ivory md:py-32" aria-labelledby="outcomes-title">
        <div className="container-x relative z-10">
          <SectionHeading eyebrow="Outcomes" title={<span id="outcomes-title">Measured results.</span>} tone="light" />
          <dl className="mt-16 grid gap-px bg-ivory/10 md:grid-cols-3">
            {project.outcomes.map((o, i) => (
              <Reveal key={o.label} delay={i * 0.1} className="bg-evergreen p-8 md:p-10">
                <dt className="sr-only">{o.label}</dt>
                <dd>
                  <span className="block font-serif text-[clamp(3rem,2.2rem+2.6vw,5rem)] leading-none text-sage">{o.value}</span>
                  <span className="mt-5 block leading-relaxed text-ivory/75">{o.label}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
          <Reveal className="mt-14 grid gap-8 lg:grid-cols-12">
            <p className="font-serif text-2xl leading-snug text-ivory/90 lg:col-span-8">{project.outcomeNarrative}</p>
          </Reveal>
          <IllustrativeNote tone="light" className="mt-10">
            Outcome figures are illustrative demonstration data for a fictional case study.
          </IllustrativeNote>
        </div>
      </section>

      {/* Next project */}
      <Link href={`/projects/${next.slug}`} className="group relative block overflow-hidden bg-evergreen text-ivory">
        <Image
          src={next.image.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40 transition-[opacity,transform] duration-[1.6s] ease-editorial group-hover:scale-[1.03] group-hover:opacity-60"
        />
        <div className="container-x relative z-10 flex flex-col gap-6 py-20 md:flex-row md:items-end md:justify-between md:py-28">
          <div>
            <p className="eyebrow text-sage">Next case study</p>
            <p className="mt-4 font-serif text-headline">{next.title}</p>
          </div>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ivory/40 transition-colors duration-500 group-hover:bg-ivory group-hover:text-evergreen">
            <ArrowRight className="h-6 w-6" aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* Related */}
      <section className="py-24 md:py-32" aria-labelledby="related-projects-title">
        <div className="container-x">
          <SectionHeading eyebrow="Related projects" title={<span id="related-projects-title">More work like this.</span>} />
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.1}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
