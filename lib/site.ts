import { photos } from "./images";

export const site = {
  name: "Veridian",
  tagline: "Environmental Intelligence. Sustainable Impact.",
  description:
    "Veridian is an environmental consultancy helping organisations navigate environmental challenges, implement sustainable strategies and create measurable, lasting impact.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://veridian.example.com",
  ogImage: photos.mistyValley,
  /**
   * Sample contact details for demonstration. Replace before launch.
   */
  contact: {
    email: "hello@veridian.example",
    phone: "+44 (0)20 0000 0000",
    phoneHref: "+442000000000",
    address: ["Sample Office", "12 Placeholder Row", "London, United Kingdom"],
    hours: "Mon – Fri, 09:00 – 18:00 GMT",
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com", icon: "instagram" },
    { label: "X", href: "https://x.com", icon: "x" },
  ] as const,
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Our Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const approach = [
  {
    number: "01",
    title: "Discover",
    text: "Understand the organisation, its environmental challenges and its opportunities — through site visits, stakeholder interviews and a rigorous review of existing data.",
    detail: "Baseline audit · Materiality mapping · Stakeholder interviews",
  },
  {
    number: "02",
    title: "Strategise",
    text: "Develop practical, research-driven environmental strategies with clear targets, realistic pathways and a business case leadership can stand behind.",
    detail: "Scenario modelling · Target setting · Investment cases",
  },
  {
    number: "03",
    title: "Implement",
    text: "Support the execution of sustainable initiatives and solutions — working alongside operational teams, suppliers and regulators until change is embedded.",
    detail: "Programme management · Supplier engagement · Permitting",
  },
  {
    number: "04",
    title: "Measure",
    text: "Monitor performance, evaluate results and identify the next opportunity for improvement, with reporting that stands up to auditors and investors alike.",
    detail: "KPI frameworks · Assurance readiness · Continuous review",
  },
] as const;

/**
 * Illustrative demonstration data only. These are not verified company results.
 */
export const impactMetrics = [
  { value: 240, suffix: "+", label: "Organisations Supported", note: "across private, public and non-profit sectors" },
  { value: 180, suffix: "", label: "Sustainability Strategies Developed", note: "from first baseline to board approval" },
  { value: 420, suffix: "+", label: "Environmental Assessments", note: "impact, risk and compliance studies" },
  { value: 36, suffix: "", label: "Countries with Projects Completed", note: "on five continents" },
] as const;

export const values = [
  {
    title: "Rigour before rhetoric",
    text: "Every recommendation is grounded in evidence. We would rather deliver an honest baseline than a flattering headline.",
  },
  {
    title: "Pragmatic ambition",
    text: "We set targets that stretch an organisation — and design pathways that its people can realistically deliver.",
  },
  {
    title: "Partnership, not prescription",
    text: "We work inside our clients’ teams, transferring knowledge so progress continues long after an engagement ends.",
  },
  {
    title: "Nature as a stakeholder",
    text: "Ecosystems cannot sit at the boardroom table. We make sure their interests are represented in every decision we inform.",
  },
] as const;

export const clientSectors = [
  "Infrastructure & Construction",
  "Energy & Utilities",
  "Public Sector & Government",
  "Manufacturing",
  "Real Estate",
  "Financial Institutions",
  "Higher Education",
  "Agriculture & Food",
] as const;
