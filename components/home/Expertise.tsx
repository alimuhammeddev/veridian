import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getFeaturedServices } from "@/lib/data/services";
import type { Service } from "@/lib/types";

function LearnMore({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span
      className={`mt-8 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${
        tone === "light" ? "text-ivory" : "text-forest group-hover:text-ivory"
      } transition-colors duration-500`}
    >
      Learn more
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );
}

/** Typographic service tile that floods with forest green on hover. */
function TextTile({ service, className = "" }: { service: Service; className?: string }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group relative flex h-full flex-col justify-between overflow-hidden border border-charcoal/10 bg-ivory p-8 md:p-10 ${className}`}
    >
      <span
        className="absolute inset-0 origin-bottom scale-y-0 bg-forest transition-transform duration-700 ease-editorial group-hover:scale-y-100"
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between">
        <span className="font-serif text-lg text-earth transition-colors duration-500 group-hover:text-sage">
          {service.number}
        </span>
        <ServiceIcon
          name={service.icon}
          className="h-9 w-9 text-forest transition-[color,transform] duration-700 ease-editorial group-hover:rotate-[-8deg] group-hover:text-sage"
        />
      </div>
      <div className="relative mt-14">
        <h3 className="font-serif text-[1.85rem] leading-tight text-evergreen transition-colors duration-500 group-hover:text-ivory">
          {service.title}
        </h3>
        <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-charcoal/70 transition-colors duration-500 group-hover:text-ivory/75">
          {service.summary}
        </p>
        <LearnMore />
      </div>
    </Link>
  );
}

/** Photographic tile: image zooms subtly while the copy lifts. */
function ImageTile({ service, className = "", tall = false }: { service: Service; className?: string; tall?: boolean }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group relative flex flex-col justify-end overflow-hidden bg-evergreen p-8 text-ivory md:p-10 ${
        tall ? "min-h-[520px] lg:min-h-full" : "min-h-[420px]"
      } ${className}`}
    >
      <Image
        src={service.image.src}
        alt={service.image.alt}
        fill
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-linear-to-t from-evergreen via-evergreen/45 to-evergreen/5" aria-hidden="true" />
      <div className="absolute top-8 right-8 left-8 flex items-start justify-between md:top-10 md:right-10 md:left-10">
        <span className="font-serif text-lg text-sage">{service.number}</span>
        <ServiceIcon name={service.icon} className="h-9 w-9 text-ivory/90" />
      </div>
      <div className="relative transition-transform duration-700 ease-editorial group-hover:-translate-y-2">
        <h3 className="max-w-md font-serif text-[clamp(2rem,1.4rem+1.6vw,3rem)] leading-[1.05]">{service.title}</h3>
        <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ivory/75">{service.summary}</p>
        <LearnMore tone="light" />
      </div>
    </Link>
  );
}

export function Expertise() {
  const [a, b, c, d, e, f] = getFeaturedServices();

  return (
    <section className="bg-ivory-deep/60 py-24 md:py-36" aria-labelledby="expertise-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow="Our Expertise"
            title={
              <span id="expertise-title">
                Expertise That Moves <em className="text-forest/80">Sustainability</em> Forward.
              </span>
            }
            className="lg:col-span-7"
          />
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-base leading-relaxed text-charcoal/75">
              Eight integrated disciplines, one consistent standard: advice that is technically rigorous, commercially
              grounded and designed to be implemented.
            </p>
            <ArrowLink href="/services" className="mt-6">
              All services
            </ArrowLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px md:mt-20 md:grid-cols-2 lg:grid-cols-12">
          <Reveal className="md:col-span-2 lg:col-span-7 lg:row-span-2">
            <ImageTile service={a} tall className="h-full" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <TextTile service={b} />
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5">
            <TextTile service={c} />
          </Reveal>
          <Reveal className="lg:col-span-4">
            <ImageTile service={d} className="h-full" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <TextTile service={e} />
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-2 lg:col-span-4">
            <TextTile service={f} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
