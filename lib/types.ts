/**
 * Content models. These mirror the shape a headless CMS (Sanity, Contentful)
 * would return, so the local data files can be swapped for API queries later
 * without touching the components.
 */

export type ImageAsset = {
  src: string;
  alt: string;
};

export type ServiceIcon =
  | "compass"
  | "sprout"
  | "file-search"
  | "cloud-lightning"
  | "scale"
  | "shield-check"
  | "sun"
  | "recycle";

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon: ServiceIcon;
  image: ImageAsset;
  /** Shown on the homepage "Our Expertise" grid */
  featured: boolean;
  challenges: { title: string; text: string }[];
  methodology: { title: string; text: string }[];
  outcomes: string[];
  related: string[];
};

export type ProjectCategory =
  | "Infrastructure"
  | "Carbon & Climate"
  | "Energy Transition"
  | "Impact Assessment"
  | "Resource Efficiency";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  industry: string;
  duration: string;
  services: string[];
  summary: string;
  image: ImageAsset;
  gallery: ImageAsset[];
  overview: string;
  challenge: string;
  strategy: string[];
  implementation: string[];
  outcomes: { value: string; label: string }[];
  outcomeNarrative: string;
  featured: boolean;
};

export type ArticleCategory =
  | "Strategy"
  | "Climate"
  | "ESG & Reporting"
  | "Energy"
  | "Assessment";

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  date: string; // ISO
  readingTime: number; // minutes
  authorId: string;
  image: ImageAsset;
  body: ArticleBlock[];
  featured: boolean;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: ImageAsset;
};
