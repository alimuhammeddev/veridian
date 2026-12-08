import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ProjectArchive } from "@/components/projects/ProjectArchive";
import { CtaSection } from "@/components/sections/CtaSection";
import { IllustrativeNote } from "@/components/ui/IllustrativeNote";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects, getProjects, projectCategories } from "@/lib/data/projects";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore illustrative Veridian case studies across sustainable infrastructure, carbon reduction, renewable energy, impact assessment and resource efficiency.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Veridian Projects", url: "/projects", images: [{ url: photos.mistyForest }] },
};

export default function ProjectsPage() {
  const projects = getProjects();
  const [featured] = getFeaturedProjects();

  return (
    <>
      <PageHero
        eyebrow="Our Projects"
        title={
          <>
            Work that leaves landscapes <em className="text-sage">better than we found them.</em>
          </>
        }
        intro="A selection of illustrative case studies showing how Veridian’s disciplines combine on real-world environmental challenges."
        image={photos.mistyForest}
        imageAlt="Mist rising from a dense forest of evergreen trees"
      />

      {/* Featured case study */}
      <section className="py-24 md:py-32" aria-labelledby="featured-case-title">
        <div className="container-x">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Eyebrow>Featured case study</Eyebrow>
            <IllustrativeNote />
          </Reveal>

          <Link href={`/projects/${featured.slug}`} className="group mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <ImageReveal className="relative aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[560px]">
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1.8s] ease-editorial group-hover:scale-[1.04]"
              />
            </ImageReveal>
            <Reveal delay={0.15} className="flex flex-col justify-center lg:col-span-5">
              <p className="eyebrow text-earth">
                {featured.category} · {featured.location}
              </p>
              <h2 id="featured-case-title" className="mt-5 font-serif text-[clamp(2.2rem,1.6rem+2vw,3.75rem)] leading-[1.02] text-evergreen text-balance">
                {featured.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-charcoal/75">{featured.summary}</p>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-charcoal/10 pt-8">
                {featured.outcomes.map((o) => (
                  <div key={o.label}>
                    <dt className="sr-only">{o.label}</dt>
                    <dd>
                      <span className="block font-serif text-3xl text-forest md:text-4xl">{o.value}</span>
                      <span className="mt-2 block text-xs leading-snug text-charcoal/60">{o.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <span className="mt-10 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-forest">
                Read the full case study
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </Reveal>
          </Link>
        </div>
      </section>

      {/* Archive */}
      <section className="bg-ivory-deep/60 py-24 md:py-32" aria-labelledby="archive-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Project gallery"
            title={<span id="archive-title">Browse by discipline.</span>}
            className="mb-14"
          />
          <ProjectArchive projects={projects} categories={projectCategories} />
          <IllustrativeNote className="mt-16" />
        </div>
      </section>

      <CtaSection
        title={
          <>
            Have a project in <em className="text-sage">mind?</em>
          </>
        }
        text="From early feasibility to long-term monitoring, we’d welcome the chance to discuss how Veridian can help."
        image={photos.windSunset}
        imageAlt="Wind turbines silhouetted against a blazing orange sunset over farmland"
      />
    </>
  );
}
