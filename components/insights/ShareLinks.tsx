"use client";

import { Check, Link2 } from "lucide-react";
import { useEffect, useState } from "react";

/** Share controls: copy the current URL, or open LinkedIn / email share intents. */
export function ShareLinks({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    const url = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }

  const shareUrl = (target: "linkedin" | "email") => {
    // Built at click-time so the real origin is used in every environment.
    const url = `${window.location.origin}${path}`;
    if (target === "linkedin") return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    return `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;
  };

  const btn =
    "inline-flex h-10 items-center gap-2 rounded-full border border-charcoal/15 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/75 transition-colors hover:border-forest hover:text-forest";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="eyebrow mr-2 text-[0.62rem] text-charcoal/50">Share</span>
      <button type="button" onClick={copy} className={btn} aria-live="polite">
        {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Link2 className="h-3.5 w-3.5" aria-hidden="true" />}
        {copied ? "Link copied" : "Copy link"}
      </button>
      <button
        type="button"
        onClick={() => window.open(shareUrl("linkedin"), "_blank", "noopener,noreferrer")}
        className={btn}
      >
        LinkedIn
      </button>
      <button type="button" onClick={() => (window.location.href = shareUrl("email"))} className={btn}>
        Email
      </button>
    </div>
  );
}
