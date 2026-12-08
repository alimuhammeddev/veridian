import Image from "next/image";
import { Counter } from "@/components/motion/Counter";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { IllustrativeNote } from "@/components/ui/IllustrativeNote";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { photos } from "@/lib/images";
import { impactMetrics } from "@/lib/site";

const pillars = [
  { title: "Lower emissions", text: "Credible pathways that reduce carbon across operations and value chains." },
  { title: "Healthier ecosystems", text: "Development that avoids harm and restores habitats where it can." },
  { title: "Resilient organisations", text: "Strategies that prepare people and assets for a changing climate." },
];

export function Impact() {
  return (
    <section className="grain relative overflow-hidden bg-evergreen text-ivory" aria-labelledby="impact-title">
      <Parallax className="absolute inset-0" strength={10}>
        <Image
          src={photos.aboveClouds}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>
      <div className="absolute inset-0 bg-evergreen/80" aria-hidden="true" />

      <div className="container-x relative z-10 py-24 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow tone="light">Impact &amp; Sustainability</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="impact-title" className="mt-6 font-serif text-headline text-balance">
                Creating Impact That Goes <em className="text-sage">Beyond Today.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8 lg:pt-14">
            <p className="text-lg leading-relaxed text-ivory/75">
              We measure success by what changes on the ground — in emissions avoided, habitats protected and
              organisations equipped to keep improving long after our work is done.
            </p>
          </Reveal>
        </div>

        <dl className="mt-20 grid border-t border-ivory/15 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {impactMetrics.map((m, i) => (
            <Reveal
              key={m.label}
              delay={i * 0.1}
              className={`border-b border-ivory/15 py-10 sm:px-8 lg:border-b-0 ${i % 2 === 1 ? "sm:border-l" : ""} ${
                i > 0 ? "lg:border-l" : ""
              } ${i === 0 ? "sm:pl-0" : ""}`}
            >
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <p className="font-serif text-[clamp(3.5rem,2.5rem+3vw,5.5rem)] leading-none text-ivory">
                  <Counter value={m.value} suffix={m.suffix} />
                </p>
                <p className="mt-5 text-sm font-semibold tracking-wide text-ivory">{m.label}</p>
                <p className="mt-1 text-sm text-ivory/55">{m.note}</p>
              </dd>
            </Reveal>
          ))}
        </dl>
        <IllustrativeNote tone="light" className="mt-6">
          Illustrative demonstration data. These figures are sample content and do not represent verified company
          achievements.
        </IllustrativeNote>

        <div className="mt-20 grid gap-10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <p className="eyebrow text-sage">0{i + 1}</p>
              <h3 className="mt-3 font-serif text-2xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/65">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
