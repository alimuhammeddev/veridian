"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { photos } from "@/lib/images";

const ease = [0.22, 1, 0.36, 1] as const;
const headline = ["Building a Future", "Where Progress", "and Nature Coexist."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, ease, delay },
  });

  return (
    <section ref={ref} aria-label="Introduction" className="grain relative h-svh min-h-[640px] overflow-hidden bg-evergreen text-ivory">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imageY }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.8, ease }}
        >
          <Image
            src={photos.mistyValley}
            alt="Low cloud drifting across a densely forested mountain valley"
            fill
            preload
            quality={85}
            sizes="100vw"
            className="object-cover object-[50%_40%]"
          />
        </motion.div>
      </motion.div>

      {/* Layered overlays: overall tint, top fade for navigation, bottom fade for copy */}
      <div className="absolute inset-0 bg-evergreen/25" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-evergreen/70 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-[75%] bg-linear-to-t from-evergreen via-evergreen/55 to-transparent" aria-hidden="true" />

      <motion.div
        className="container-x relative z-10 flex h-full flex-col justify-end pb-24 md:pb-20"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.p {...fade(0.3)} className="eyebrow flex items-center gap-3 text-ivory/85 [text-shadow:0_1px_12px_rgba(16,40,32,0.6)]">
          <span className="h-px w-10 bg-current" aria-hidden="true" />
          Environmental Intelligence. Sustainable Impact.
        </motion.p>

        <h1 className="mt-7 font-serif text-[clamp(2.75rem,1.2rem+6.6vw,8.25rem)] leading-[0.95] tracking-[-0.03em]">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${i === 2 ? "italic text-sage" : ""} ${i === 1 ? "md:pl-[8vw]" : ""}`}
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.3, ease, delay: 0.45 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid items-end gap-8 md:mt-12 lg:grid-cols-12">
          <motion.p
            {...fade(1)}
            className="max-w-md text-base leading-relaxed text-ivory/80 md:text-lg lg:col-span-5 lg:col-start-1"
          >
            We help organisations navigate environmental challenges, unlock sustainable opportunities, and create lasting
            impact through intelligent environmental solutions.
          </motion.p>
          <motion.div
            {...fade(1.15)}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:col-start-7 lg:justify-end"
          >
            <Link href="/services" className={buttonClasses("solid-light")}>
              Explore Our Expertise <ButtonArrow />
            </Link>
            <Link href="/contact" className={buttonClasses("outline-light")}>
              Let&apos;s Work Together <ButtonArrow />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#introduction"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute right-14 bottom-6 z-10 hidden flex-col items-center gap-3 text-ivory/60 transition-colors hover:text-ivory lg:flex"
        aria-label="Scroll to introduction"
      >
        <span className="eyebrow text-[0.6rem] [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-0 animate-scroll-cue bg-ivory" />
        </span>
      </motion.a>
    </section>
  );
}
