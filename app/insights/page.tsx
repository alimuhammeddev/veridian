import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArticleMeta } from "@/components/cards/ArticleCard";
import { InsightsArchive } from "@/components/insights/InsightsArchive";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { articleCategories, getArticles, getFeaturedArticle } from "@/lib/data/articles";
import { getTeamMember } from "@/lib/data/team";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives from Veridian on corporate sustainability, climate risk, ESG reporting, renewable energy and environmental assessment.",
  alternates: { canonical: "/insights" },
  openGraph: { title: "Veridian Insights", url: "/insights", images: [{ url: photos.forestCoast }] },
};

export default function InsightsPage() {
  const featured = getFeaturedArticle();
  const author = getTeamMember(featured.authorId);
  const articles = getArticles().map((a) => ({ ...a, authorName: getTeamMember(a.authorId)?.name ?? "" }));

  return (
    <>
      <PageHero
        eyebrow="Insights & Perspectives"
        title={
          <>
            Knowledge for a more <em className="text-sage">sustainable future.</em>
          </>
        }
        intro="Analysis, guidance and points of view from Veridian’s specialists on the questions shaping environmental strategy today."
        image={photos.forestCoast}
        imageAlt="Aerial view of dense green forest meeting bright turquoise water"
      />

      {/* Featured article */}
      <section className="py-24 md:py-32" aria-labelledby="featured-article-title">
        <div className="container-x">
          <Reveal>
            <Eyebrow>Featured article</Eyebrow>
          </Reveal>
          <Link href={`/insights/${featured.slug}`} className="group mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <ImageReveal className="relative aspect-[16/10] overflow-hidden lg:col-span-7">
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1.8s] ease-editorial group-hover:scale-[1.04]"
              />
            </ImageReveal>
            <Reveal delay={0.15} className="flex flex-col justify-center lg:col-span-5">
              <ArticleMeta article={featured} />
              <h2
                id="featured-article-title"
                className="mt-5 font-serif text-[clamp(2.1rem,1.6rem+1.8vw,3.5rem)] leading-[1.05] text-evergreen text-balance decoration-sage decoration-1 underline-offset-8 group-hover:underline"
              >
                {featured.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-charcoal/75">{featured.excerpt}</p>
              {author && (
                <div className="mt-8 flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image src={author.image.src} alt="" fill sizes="48px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{author.name}</p>
                    <p className="text-xs text-charcoal/55">{author.role}</p>
                  </div>
                </div>
              )}
              <span className="mt-8 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-forest">
                Read article
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </Reveal>
          </Link>
        </div>
      </section>

      {/* Archive */}
      <section className="bg-ivory-deep/60 py-24 md:py-32" aria-labelledby="latest-title">
        <div className="container-x">
          <SectionHeading eyebrow="Latest articles" title={<span id="latest-title">Explore the archive.</span>} className="mb-14" />
          <InsightsArchive articles={articles} categories={articleCategories} />
        </div>
      </section>

      {/* Newsletter */}
      <section className="grain relative overflow-hidden bg-evergreen py-24 text-ivory md:py-28">
        <div className="container-x relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <h2 className="font-serif text-headline text-balance">
              Perspectives, <em className="text-sage">delivered quarterly.</em>
            </h2>
            <p className="mt-6 max-w-md text-ivory/70">
              A considered briefing on regulation, climate science and sustainable strategy — no noise, no spam.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <NewsletterForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
