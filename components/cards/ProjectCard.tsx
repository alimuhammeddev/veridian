import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/lib/types";

export function ProjectCard({ project, headingLevel = 3 }: { project: Project; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory-deep">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-evergreen/60 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="absolute top-4 left-4 rounded-full bg-ivory/90 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-evergreen backdrop-blur">
          {project.category}
        </span>
        <span className="absolute right-4 bottom-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-ivory text-evergreen opacity-0 transition-all duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="flex items-center gap-1.5 text-xs text-charcoal/55">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {project.location} · {project.year}
        </p>
        <H className="mt-2 font-serif text-[1.6rem] leading-tight text-evergreen">{project.title}</H>
        <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-charcoal/70">{project.summary}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest">
          View case study<span className="sr-only">: {project.title}</span>
        </span>
      </div>
    </Link>
  );
}
