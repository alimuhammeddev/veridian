"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ButtonArrow } from "@/components/ui/Button";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { navigation, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The header stays fixed and always visible; it only switches from
  // transparent to solid once the page has scrolled past the top.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  // Lock page scroll and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const solid = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,padding] duration-500 ease-editorial ${
          solid
            ? "bg-ivory/92 py-3 text-evergreen shadow-[0_1px_0_rgba(36,40,36,0.08)] backdrop-blur-md"
            : "bg-transparent py-5 text-ivory md:py-7"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Logo onNavigate={close} className="relative z-10" />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {navigation.slice(1).map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative py-2 text-[0.8rem] font-medium tracking-[0.06em]"
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-editorial ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={`group hidden items-center gap-3 rounded-full px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 md:inline-flex ${
                solid ? "bg-forest text-ivory hover:bg-evergreen" : "bg-ivory text-evergreen hover:bg-white"
              }`}
            >
              Let&apos;s Talk Sustainability
              <ButtonArrow />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-current/25 transition-colors hover:border-current lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease }}
            className="grain fixed inset-0 z-40 flex flex-col overflow-y-auto bg-evergreen px-5 pt-28 pb-10 text-ivory sm:px-8 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex-1">
              <ul className="space-y-1">
                {navigation.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.05 }}
                      className="border-b border-ivory/10"
                    >
                      <Link
                        href={item.href}
                        onNavigate={close}
                        aria-current={active ? "page" : undefined}
                        className="flex items-baseline justify-between py-4 font-serif text-[2.1rem] leading-tight sm:text-5xl"
                      >
                        <span className={active ? "italic text-sage" : ""}>{item.label}</span>
                        <span className="font-sans text-xs tracking-[0.2em] text-ivory/40">0{i + 1}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 space-y-6"
            >
              <Link
                href="/contact"
                onNavigate={close}
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-ivory px-7 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-evergreen"
              >
                Let&apos;s Talk Sustainability <ButtonArrow />
              </Link>
              <div className="flex items-center justify-between gap-4">
                <a href={`mailto:${site.contact.email}`} className="text-sm text-ivory/70">
                  {site.contact.email}
                </a>
                <SocialIcons />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
