"use client";

import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useId } from "react";

/** Category chips with an animated active pill, plus a search field. */
export function FilterBar<T extends string>({
  categories,
  active,
  onCategory,
  query,
  onQuery,
  searchLabel,
  searchPlaceholder,
  counts,
}: {
  categories: readonly T[];
  active: T | "All";
  onCategory: (c: T | "All") => void;
  query: string;
  onQuery: (q: string) => void;
  searchLabel: string;
  searchPlaceholder: string;
  counts: Record<string, number>;
}) {
  const id = useId();
  const all: (T | "All")[] = ["All", ...categories];

  return (
    <div className="flex flex-col gap-6 border-b border-charcoal/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
      <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {all.map((c) => {
          const isActive = active === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => onCategory(c)}
              aria-pressed={isActive}
              className={`relative shrink-0 rounded-full px-4 py-2.5 text-[0.78rem] font-medium whitespace-nowrap transition-colors duration-300 ${
                isActive ? "text-ivory" : "text-charcoal/70 hover:text-evergreen"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={`${id}-pill`}
                  className="absolute inset-0 rounded-full bg-forest"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative">
                {c}
                <span className={`ml-1.5 text-[0.7rem] ${isActive ? "text-sage" : "text-charcoal/40"}`}>
                  {counts[c] ?? 0}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative w-full lg:max-w-xs">
        <label htmlFor={`${id}-search`} className="sr-only">
          {searchLabel}
        </label>
        <Search className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-charcoal/45" aria-hidden="true" />
        <input
          id={`${id}-search`}
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full border-b border-charcoal/20 bg-transparent py-3 pr-8 pl-7 text-sm text-charcoal placeholder:text-charcoal/45 transition-colors focus:border-forest focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQuery("")}
            className="absolute top-1/2 right-0 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-charcoal/60 hover:bg-charcoal/5 hover:text-charcoal"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export function EmptyResults({ onReset, label }: { onReset: () => void; label: string }) {
  return (
    <div className="py-24 text-center">
      <p className="font-serif text-3xl text-evergreen">No {label} match your search.</p>
      <p className="mt-3 text-charcoal/60">Try a different keyword or browse all categories.</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 rounded-full border border-charcoal/25 px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-forest hover:text-forest"
      >
        Reset filters
      </button>
    </div>
  );
}

export const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
