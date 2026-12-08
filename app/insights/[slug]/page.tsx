import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { ShareLinks } from "@/components/insights/ShareLinks";
import { Reveal } from "@/components/motion/Reveal";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate, getArticle, getArticles, getRelatedArticles } from "@/lib/data/articles";
import { getTeamMember } from "@/lib/data/team";
import { site } from "@/lib/site";
import type { ArticleBlock } from "@/lib/types";

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };
  const author = getTeamMember(article.authorId);
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    authors: author ? [{ name: author.name }] : undefined,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/insights/${article.slug}`,
      publishedTime: article.date,
      authors: author ? [author.name] : undefined,
      section: article.category,
      images: [{ url: article.image.src, alt: article.image.alt }],
    },
  };
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "quote":
      return (
        <blockquote>
          <p>{block.text}</p>
        </blockquote>
      );
    case "list":
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const author = getTeamMember(article.authorId);
  const related = getRelatedArticles(article);
  const path = `/insights/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [article.image.src],
    datePublished: article.date,
    author: author ? [{ "@type": "Person", name: author.name, jobTitle: author.role }] : undefined,
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}${path}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <article>
        {/* Header */}
        <header className="grain relative overflow-hidden bg-evergreen pt-40 pb-16 text-ivory md:pt-48 md:pb-24">
          <div className="container-x relative z-10">
            <Reveal>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ivory/70 hover:text-ivory"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All insights
              </Link>
            </Reveal>
            <div className="mx-auto mt-12 max-w-4xl text-center">
              <Reveal delay={0.05}>
                <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-ivory/70">
                  <span className="eyebrow text-[0.62rem] text-sage">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.date}>{formatDate(article.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{article.readingTime} min read</span>
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-8 font-serif text-[clamp(2.4rem,1.5rem+3.6vw,5.25rem)] leading-[1.02] tracking-[-0.02em] text-balance">
                  {article.title}
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ivory/75">{article.excerpt}</p>
              </Reveal>
              {author && (
                <Reveal delay={0.2} className="mt-10 flex items-center justify-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-ivory/20">
                    <Image src={author.image.src} alt="" fill sizes="48px" className="object-cover" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold">{author.name}</p>
                    <p className="text-xs text-ivory/60">{author.role}</p>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </header>

        {/* Cover image overlapping the header */}
        <div className="bg-linear-to-b from-evergreen from-50% to-ivory to-50%">
          <div className="container-x">
            <div className="relative mx-auto aspect-video max-w-6xl overflow-hidden">
              <Image
                src={article.image.src}
                alt={article.image.alt}
                fill
                preload
                sizes="(min-width: 1280px) 1150px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="container-x py-16 md:py-24">
          <div className="mx-auto max-w-2xl">
            <div className="prose-veridian dropcap">
              {article.body.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>

            <div className="mt-16 border-t border-charcoal/10 pt-8">
              <ShareLinks title={article.title} path={path} />
            </div>

            {author && (
              <aside className="mt-12 flex flex-col gap-6 bg-ivory-deep p-8 sm:flex-row sm:items-start" aria-label="About the author">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full">
                  <Image src={author.image.src} alt={author.image.alt} fill sizes="80px" className="object-cover" />
                </div>
                <div>
                  <p className="eyebrow text-[0.62rem] text-earth">Written by</p>
                  <p className="mt-2 font-serif text-2xl text-evergreen">{author.name}</p>
                  <p className="text-sm text-charcoal/60">{author.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{author.bio}</p>
                  <p className="mt-3 text-xs text-charcoal/45">Fictional author profile for demonstration.</p>
                </div>
              </aside>
            )}
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="bg-ivory-deep/60 py-24 md:py-32" aria-labelledby="related-articles-title">
        <div className="container-x">
          <SectionHeading eyebrow="Related articles" title={<span id="related-articles-title">Continue reading.</span>} />
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 0.1}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
