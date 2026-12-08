"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useDeferredValue, useMemo, useState } from "react";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { EmptyResults, FilterBar, normalise } from "@/components/ui/FilterBar";
import type { Article, ArticleCategory } from "@/lib/types";

type SearchableArticle = Article & { authorName: string };

export function InsightsArchive({
  articles,
  categories,
}: {
  articles: SearchableArticle[];
  categories: ArticleCategory[];
}) {
  const [category, setCategory] = useState<ArticleCategory | "All">("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const searched = useMemo(() => {
    const q = normalise(deferredQuery.trim());
    if (!q) return articles;
    return articles.filter((a) => {
      const bodyText = a.body.map((b) => (b.type === "list" ? b.items.join(" ") : b.text)).join(" ");
      return normalise([a.title, a.excerpt, a.category, a.authorName, bodyText].join(" ")).includes(q);
    });
  }, [articles, deferredQuery]);

  const visible = category === "All" ? searched : searched.filter((a) => a.category === category);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: searched.length };
    for (const a of searched) c[a.category] = (c[a.category] ?? 0) + 1;
    return c;
  }, [searched]);

  return (
    <div>
      <FilterBar
        categories={categories}
        active={category}
        onCategory={setCategory}
        query={query}
        onQuery={setQuery}
        searchLabel="Search insights"
        searchPlaceholder="Search articles, topics or authors"
        counts={counts}
      />
      <p className="mt-6 text-sm text-charcoal/55" aria-live="polite">
        {visible.length} {visible.length === 1 ? "article" : "articles"}
        {deferredQuery.trim() && <> matching “{deferredQuery.trim()}”</>}
      </p>

      {visible.length === 0 ? (
        <EmptyResults
          label="articles"
          onReset={() => {
            setCategory("All");
            setQuery("");
          }}
        />
      ) : (
        <motion.ul layout className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((a) => (
              <motion.li
                key={a.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <ArticleCard article={a} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
