import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArticleMeta, ArticleRow } from "@/components/cards/ArticleCard";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getArticles, getFeaturedArticle } from "@/lib/data/articles";

export function Insights() {
  const featured = getFeaturedArticle();
  const rest = getArticles()
    .filter((a) => a.slug !== featured.slug)
    .slice(0, 4);

  return (
    <section className="bg-ivory-deep/60 py-24 md:py-36" aria-labelledby="insights-title">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Insights & Perspectives"
            title={
              <span id="insights-title">
                Knowledge for a More <em className="text-forest/80">Sustainable</em> Future.
              </span>
            }
            className="max-w-3xl"
          />
          <Reveal delay={0.1}>
            <ArrowLink href="/insights">All insights</ArrowLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <Link href={`/insights/${featured.slug}`} className="group block">
              <ImageReveal className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-[1.8s] ease-editorial group-hover:scale-[1.04]"
                />
              </ImageReveal>
              <div className="mt-8">
                <ArticleMeta article={featured} />
                <h3 className="mt-4 max-w-2xl font-serif text-[clamp(1.9rem,1.4rem+1.6vw,3rem)] leading-[1.08] text-evergreen text-balance decoration-sage decoration-1 underline-offset-8 group-hover:underline">
                  {featured.title}
                </h3>
                <p className="mt-4 max-w-xl leading-relaxed text-charcoal/70">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest">
                  Read article<span className="sr-only">: {featured.title}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="lg:col-span-5">
            <p className="eyebrow border-b border-charcoal/15 pb-4 text-earth">Latest</p>
            <ul className="divide-y divide-charcoal/10">
              {rest.map((a, i) => (
                <Reveal as="li" key={a.slug} delay={i * 0.08} className="py-7">
                  <ArticleRow article={a} />
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
