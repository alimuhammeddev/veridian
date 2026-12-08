import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { getServices } from "@/lib/data/services";
import { photos } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Veridian about sustainability strategy, environmental assessment, climate risk, ESG or compliance.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Veridian", url: "/contact", images: [{ url: photos.cliffSunrise }] },
};

/** Stylised map placeholder — a contour-line composition with a location pin. */
function MapPlaceholder() {
  return (
    <figure className="relative overflow-hidden bg-evergreen text-ivory">
      <svg viewBox="0 0 600 380" className="block h-auto w-full" role="img" aria-labelledby="map-title">
        <title id="map-title">Stylised map placeholder showing a sample office location</title>
        <rect width="600" height="380" fill="#102820" />
        {Array.from({ length: 14 }).map((_, i) => (
          <path
            key={i}
            d={`M-20 ${40 + i * 26} C 120 ${10 + i * 24}, 220 ${90 + i * 22}, 330 ${50 + i * 25} S 520 ${20 + i * 27}, 640 ${70 + i * 24}`}
            fill="none"
            stroke="#a5b39d"
            strokeOpacity={0.08 + (i % 4) * 0.035}
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 55} y1="0" x2={i * 55} y2="380" stroke="#f5f4ef" strokeOpacity="0.04" />
        ))}
        <path d="M0 250 C 120 230, 180 300, 300 270 S 480 220, 600 260" fill="none" stroke="#a5b39d" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 6" />
        <circle cx="318" cy="176" r="46" fill="#a5b39d" fillOpacity="0.08" />
        <circle cx="318" cy="176" r="22" fill="#a5b39d" fillOpacity="0.15" />
        <circle cx="318" cy="176" r="6" fill="#f5f4ef" />
      </svg>
      <figcaption className="absolute bottom-0 left-0 flex w-full items-end justify-between gap-4 p-6">
        <span>
          <span className="eyebrow block text-[0.6rem] text-sage">Office location</span>
          <span className="mt-1 block font-serif text-xl">{site.contact.address.at(-1)}</span>
        </span>
        <span className="text-right text-[0.7rem] text-ivory/50">Map placeholder · sample location</span>
      </figcaption>
    </figure>
  );
}

function FormFallback() {
  return (
    <div className="space-y-8" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-16 border-b border-charcoal/15" />
      ))}
      <div className="h-40 border-b border-charcoal/15" />
    </div>
  );
}

export default function ContactPage() {
  const services = getServices().map((s) => ({ slug: s.slug, title: s.title }));

  const details = [
    { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: Phone, label: "Telephone", value: site.contact.phone, href: `tel:${site.contact.phoneHref}` },
    { icon: MapPin, label: "Office", value: site.contact.address.join(", ") },
    { icon: Clock, label: "Hours", value: site.contact.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk <em className="text-sage">sustainability.</em>
          </>
        }
        intro="Whether you have a defined brief or an early-stage question, we’d be glad to hear from you. A specialist — not a sales team — will respond."
        image={photos.cliffSunrise}
        imageAlt="Green clifftops beneath a dramatic sunrise sky"
        objectPosition="center 60%"
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-20 lg:grid-cols-12 lg:gap-16">
          {/* Details */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Get in touch</Eyebrow>
              <h2 className="mt-6 font-serif text-[clamp(2rem,1.5rem+1.6vw,3.25rem)] leading-[1.08] text-evergreen text-balance">
                Every lasting change starts with a conversation.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-12 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex gap-5 py-5">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-forest" strokeWidth={1.4} aria-hidden="true" />
                    <div>
                      <p className="eyebrow text-[0.6rem] text-charcoal/50">{label}</p>
                      {href ? (
                        <a href={href} className="mt-1 block text-charcoal underline-offset-4 hover:text-forest hover:underline">
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 text-charcoal">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-charcoal/50">
                Contact details shown are sample information for this demonstration website.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <MapPlaceholder />
            </Reveal>

            <Reveal delay={0.2} className="mt-10 flex items-center justify-between gap-6 bg-evergreen p-6">
              <p className="text-sm text-ivory/80">Follow our work</p>
              <SocialIcons />
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal className="border border-charcoal/10 bg-white/55 p-6 sm:p-10 md:p-12">
              <h2 className="font-serif text-3xl text-evergreen">Send an enquiry</h2>
              <p className="mt-3 mb-10 text-charcoal/65">Tell us about your organisation and what you’d like to achieve.</p>
              <Suspense fallback={<FormFallback />}>
                <ContactForm services={services} />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
