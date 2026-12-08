"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { ImageAsset } from "@/lib/types";

const subscribeNoop = () => () => {};

/** Editorial image grid that opens into an accessible, keyboard-navigable lightbox. */
export function ProjectGallery({ images, title }: { images: ImageAsset[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const open = index !== null;
  const close = useCallback(() => {
    if (index !== null) triggerRefs.current[index]?.focus();
    setIndex(null);
  }, [index]);
  const go = useCallback(
    (step: number) => {
      setDirection(step);
      setIndex((i) => (i === null ? i : (i + step + images.length) % images.length));
    },
    [images.length]
  );

  // Close the lightbox if the page is hidden by client-side navigation.
  useLayoutEffect(() => () => setIndex(null), []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, go]);

  const layout = ["md:col-span-7 aspect-[4/3]", "md:col-span-5 aspect-[4/5] md:mt-24", "md:col-span-8 md:col-start-3 aspect-[16/9]"];

  return (
    <>
      <ul className="grid gap-6 md:grid-cols-12 md:gap-8">
        {images.map((img, i) => (
          <li key={img.src} className={`relative ${layout[i % layout.length]}`}>
            <button
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => {
                setDirection(0);
                setIndex(i);
              }}
              className="group absolute inset-0 overflow-hidden bg-ivory-deep"
              aria-label={`Open image ${i + 1} of ${images.length}: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.04]"
              />
              <span className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-evergreen opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && index !== null && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${title} — image gallery`}
                className="fixed inset-0 z-60 flex flex-col bg-evergreen/97 text-ivory"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={close}
              >
                <div className="flex items-center justify-between px-5 py-5 sm:px-8" onClick={(e) => e.stopPropagation()}>
                  <p className="text-sm text-ivory/70">
                    <span className="text-ivory">{String(index + 1).padStart(2, "0")}</span> /{" "}
                    {String(images.length).padStart(2, "0")}
                  </p>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={close}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 hover:border-ivory"
                    aria-label="Close gallery"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="relative flex-1 overflow-hidden" onClick={(e) => e.stopPropagation()}>
                  <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    <motion.figure
                      key={index}
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 80 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -80 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 flex flex-col px-5 pb-6 sm:px-20"
                    >
                      <div className="relative flex-1">
                        <Image
                          src={images[index].src}
                          alt={images[index].alt}
                          fill
                          sizes="100vw"
                          className="object-contain"
                        />
                      </div>
                      <figcaption className="mx-auto mt-4 max-w-2xl text-center text-sm text-ivory/70">
                        {images[index].alt}
                      </figcaption>
                    </motion.figure>
                  </AnimatePresence>

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => go(-1)}
                        className="absolute top-1/2 left-3 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 backdrop-blur transition-colors hover:bg-ivory/20 sm:left-6"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => go(1)}
                        className="absolute top-1/2 right-3 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 backdrop-blur transition-colors hover:bg-ivory/20 sm:right-6"
                        aria-label="Next image"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
