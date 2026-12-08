"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useDeferredValue, useMemo, useState } from "react";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { EmptyResults, FilterBar, normalise } from "@/components/ui/FilterBar";
import type { Project, ProjectCategory } from "@/lib/types";

export function ProjectArchive({ projects, categories }: { projects: Project[]; categories: ProjectCategory[] }) {
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const searched = useMemo(() => {
    const q = normalise(deferredQuery.trim());
    if (!q) return projects;
    return projects.filter((p) =>
      normalise([p.title, p.summary, p.location, p.industry, p.category, ...p.services].join(" ")).includes(q)
    );
  }, [projects, deferredQuery]);

  const visible = category === "All" ? searched : searched.filter((p) => p.category === category);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: searched.length };
    for (const p of searched) c[p.category] = (c[p.category] ?? 0) + 1;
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
        searchLabel="Search projects"
        searchPlaceholder="Search by sector, place or service"
        counts={counts}
      />

      <p className="mt-6 text-sm text-charcoal/55" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      {visible.length === 0 ? (
        <EmptyResults
          label="projects"
          onReset={() => {
            setCategory("All");
            setQuery("");
          }}
        />
      ) : (
        <motion.ul layout className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={p} headingLevel={3} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
