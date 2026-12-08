import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { IllustrativeNote } from "@/components/ui/IllustrativeNote";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/lib/data/projects";
import type { Project } from "@/lib/types";

function Meta({ project, tone = "dark" }: { project: Project; tone?: "dark" | "light" }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-xs ${tone === "light" ? "text-ivory/70" : "text-charcoal/60"}`}
    >
      <span className={`eyebrow text-[0.62rem] ${tone === "light" ? "text-sage" : "text-earth"}`}>{project.category}</span>
      <span className="inline-flex items-center gap-1.5">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        {project.location}
      </span>
    </div>
  );
}

function CaseLink({ project, tone = "dark" }: { project: Project; tone?: "dark" | "light" }) {
  return (
    <span
      className={`mt-6 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${
        tone === "light" ? "text-ivory" : "text-forest"
      }`}
    >
      View case study
      <span className="sr-only">: {project.title}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
    </span>
  );
}

export function FeaturedProjects() {
  const [lead, second, third, fourth] = getFeaturedProjects();

  return (
    <section className="py-24 md:py-36" aria-labelledby="projects-title">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title={<span id="projects-title">Impact in <em className="text-forest/80">Practice.</em></span>}
          />
          <Reveal delay={0.1} className="md:max-w-sm md:text-right">
            <IllustrativeNote className="md:justify-end">
              Illustrative case studies. Clients and outcomes shown are fictional demonstration content.
            </IllustrativeNote>
            <ArrowLink href="/projects" className="mt-5">
              All projects
            </ArrowLink>
          </Reveal>
        </div>

        {/* Lead project — cinematic full-width */}
        <Link href={`/projects/${lead.slug}`} className="group relative mt-16 block overflow-hidden text-ivory md:mt-20">
          <ImageReveal className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]">
            <Image
              src={lead.image.src}
              alt={lead.image.alt}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-[1.8s] ease-editorial group-hover:scale-[1.04]"
            />
          </ImageReveal>
          <div className="absolute inset-0 bg-linear-to-t from-evergreen/95 via-evergreen/30 to-transparent lg:bg-linear-to-r lg:from-evergreen/90 lg:via-evergreen/35" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:top-0 lg:right-auto lg:flex lg:w-[46%] lg:flex-col lg:justify-end lg:p-14">
            <Meta project={lead} tone="light" />
            <h3 className="mt-4 font-serif text-[clamp(2rem,1.3rem+2.4vw,3.75rem)] leading-[1.02] text-balance">{lead.title}</h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75 md:text-base">{lead.summary}</p>
            <CaseLink project={lead} tone="light" />
          </div>
        </Link>

        {/* Asymmetric pair */}
        <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <Link href={`/projects/${second.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={second.image.src}
                  alt={second.image.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.05]"
                />
              </div>
              <div className="mt-6">
                <Meta project={second} />
                <h3 className="mt-3 font-serif text-title text-evergreen">{second.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-charcoal/70">{second.summary}</p>
                <CaseLink project={second} />
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-6 md:col-start-7 md:pt-40">
            <Link href={`/projects/${third.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={third.image.src}
                  alt={third.image.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.05]"
                />
              </div>
              <div className="mt-6">
                <Meta project={third} />
                <h3 className="mt-3 font-serif text-title text-evergreen">{third.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-charcoal/70">{third.summary}</p>
                <CaseLink project={third} />
              </div>
            </Link>
          </Reveal>
        </div>

        {/* Horizontal feature row */}
        <Reveal className="mt-20 md:mt-28">
          <Link
            href={`/projects/${fourth.slug}`}
            className="group grid items-center gap-8 border-t border-charcoal/10 pt-10 md:grid-cols-12 md:gap-10"
          >
            <div className="md:col-span-5 md:order-2 md:col-start-8">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={fourth.image.src}
                  alt={fourth.image.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.05]"
                />
              </div>
            </div>
            <div className="md:col-span-6 md:order-1">
              <p className="font-serif text-7xl leading-none text-charcoal/10 md:text-8xl">04</p>
              <div className="mt-4">
                <Meta project={fourth} />
              </div>
              <h3 className="mt-3 font-serif text-title text-evergreen">{fourth.title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-charcoal/70">{fourth.summary}</p>
              <CaseLink project={fourth} />
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
