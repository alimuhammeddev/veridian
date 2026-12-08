import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/data/articles";
import type { Article } from "@/lib/types";

export function ArticleMeta({ article, tone = "dark" }: { article: Article; tone?: "dark" | "light" }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs ${tone === "light" ? "text-ivory/70" : "text-charcoal/55"}`}>
      <span className={`eyebrow text-[0.62rem] ${tone === "light" ? "text-sage" : "text-earth"}`}>{article.category}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{article.readingTime} min read</span>
    </div>
  );
}

function ReadLink({ title }: { title: string }) {
  return (
    <span className="mt-5 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest">
      Read article<span className="sr-only">: {title}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
    </span>
  );
}

/** Vertical card for grids. */
export function ArticleCard({ article, headingLevel = 3 }: { article: Article; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link href={`/insights/${article.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden bg-ivory-deep">
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <ArticleMeta article={article} />
        <H className="mt-3 font-serif text-[1.6rem] leading-tight text-evergreen decoration-sage decoration-1 underline-offset-[6px] group-hover:underline">
          {article.title}
        </H>
        <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-charcoal/70">{article.excerpt}</p>
        <div className="mt-auto">
          <ReadLink title={article.title} />
        </div>
      </div>
    </Link>
  );
}

/** Compact horizontal row for side lists. */
export function ArticleRow({ article }: { article: Article }) {
  return (
    <Link href={`/insights/${article.slug}`} className="group grid grid-cols-[7rem_1fr] gap-5 sm:grid-cols-[10rem_1fr] sm:gap-7">
      <div className="relative aspect-square overflow-hidden bg-ivory-deep">
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          sizes="160px"
          className="object-cover transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.08]"
        />
      </div>
      <div className="flex flex-col justify-center">
        <ArticleMeta article={article} />
        <h3 className="mt-2 font-serif text-xl leading-snug text-evergreen decoration-sage decoration-1 underline-offset-4 group-hover:underline sm:text-2xl">
          {article.title}
        </h3>
        <p className="mt-2 hidden line-clamp-2 text-sm leading-relaxed text-charcoal/65 sm:block">{article.excerpt}</p>
      </div>
    </Link>
  );
}
