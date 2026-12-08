import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { navigation, site } from "@/lib/site";
import { getServices } from "@/lib/data/services";
import { NewsletterForm } from "./NewsletterForm";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const services = getServices();

  return (
    <footer className="grain relative overflow-hidden bg-evergreen text-ivory">
      {/* Oversized wordmark watermark */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 font-serif text-[17vw] leading-none tracking-[0.04em] whitespace-nowrap text-ivory/[0.035] select-none"
      >
        VERIDIAN
      </p>

      <div className="container-x relative z-10 pt-24 pb-10 md:pt-32">
        <div className="grid gap-16 border-b border-ivory/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Logo />
            <p className="mt-10 max-w-xl font-serif text-title text-ivory/90 text-balance">
              Environmental intelligence for organisations shaping what comes next.
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/60">{site.description}</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <NewsletterForm />
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="eyebrow text-sage">Explore</h2>
            <ul className="mt-6 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow text-sage">Services</h2>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-sage">Contact</h2>
            <address className="mt-6 space-y-3 text-sm not-italic text-ivory/75">
              <p>
                <a href={`mailto:${site.contact.email}`} className="transition-colors hover:text-ivory">
                  {site.contact.email}
                </a>
              </p>
              <p>
                <a href={`tel:${site.contact.phoneHref}`} className="transition-colors hover:text-ivory">
                  {site.contact.phone}
                </a>
              </p>
              <p className="leading-relaxed">
                {site.contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="pt-1 text-xs text-ivory/45">Sample contact details for demonstration.</p>
            </address>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-sage">Follow</h2>
            <SocialIcons className="mt-6" />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-6 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> Veridian Environmental Consultancy. A portfolio demonstration website.
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 uppercase tracking-[0.18em] hover:text-ivory">
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
