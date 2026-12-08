"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { approach } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

/** Four-stage methodology as a timeline whose line draws as you scroll. */
export function Approach() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section className="grain relative overflow-hidden bg-evergreen py-24 text-ivory md:py-36" aria-labelledby="approach-title">
      <div className="container-x relative z-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow tone="light">Our Approach</Eyebrow>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <h2 id="approach-title" className="font-serif text-headline text-balance">
              From Environmental Challenges to <em className="text-sage">Measurable Progress.</em>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/70">
              Every engagement follows a disciplined, transparent methodology — adapted to each organisation, but never
              compromised on rigour.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-20 md:mt-28">
          {/* Horizontal track (desktop) */}
          <div className="absolute top-[2.65rem] right-0 left-0 hidden h-px bg-ivory/15 lg:block" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-sage"
              style={reduce ? { scaleX: 1 } : { scaleX: progress }}
            />
          </div>
          {/* Vertical track (mobile/tablet) */}
          <div className="absolute top-2 bottom-2 left-[1.05rem] w-px bg-ivory/15 lg:hidden" aria-hidden="true">
            <motion.div className="h-full w-full origin-top bg-sage" style={reduce ? { scaleY: 1 } : { scaleY: progress }} />
          </div>

          <ol className="grid gap-14 lg:grid-cols-4 lg:gap-10">
            {approach.map((step, i) => (
              <motion.li
                key={step.number}
                className="relative pl-14 lg:pl-0"
                initial={reduce ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.9, ease, delay: i * 0.12 }}
              >
                <div className="absolute top-1 left-0 lg:static">
                  <span className="relative flex h-[2.2rem] w-[2.2rem] items-center justify-center rounded-full border border-sage/60 bg-evergreen lg:mt-6">
                    <span className="h-2 w-2 rounded-full bg-sage" />
                  </span>
                </div>
                <p className="font-serif text-6xl leading-none text-ivory/15 lg:mt-10 lg:text-7xl">{step.number}</p>
                <h3 className="mt-4 font-serif text-3xl">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-ivory/70">{step.text}</p>
                <p className="mt-6 border-t border-ivory/10 pt-4 text-xs leading-relaxed tracking-wide text-sage">
                  {step.detail}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
