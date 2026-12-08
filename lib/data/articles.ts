import { photos } from "../images";
import type { Article, ArticleCategory } from "../types";

export const articles: Article[] = [
  {
    slug: "future-of-corporate-sustainability",
    title: "Understanding the Future of Corporate Sustainability",
    excerpt:
      "Sustainability is moving from the communications department to the core of corporate strategy. What changes when environmental performance becomes a measure of competitiveness?",
    category: "Strategy",
    date: "2026-11-18",
    readingTime: 8,
    authorId: "eleanor-hart",
    image: { src: photos.architectureWhite, alt: "An angular white building with a glass facade against a pale sky" },
    featured: true,
    body: [
      { type: "p", text: "For much of the last two decades, corporate sustainability lived at the edges of the organisation. It was a report published once a year, a page on the website, a set of commitments that rarely influenced how capital was allocated or how products were designed. That era is ending." },
      { type: "p", text: "Three forces are converging to move environmental performance to the centre of strategy: regulation that demands standardised, audited disclosure; capital markets that increasingly price environmental risk; and physical climate impacts that are already disrupting operations and supply chains." },
      { type: "h2", text: "From disclosure to decision-making" },
      { type: "p", text: "The most significant shift is not in what companies report, but in how environmental information is used. Leading organisations now treat carbon, water and biodiversity data with the same seriousness as financial data — integrating it into investment appraisals, procurement decisions and executive incentives." },
      { type: "quote", text: "The question is no longer whether sustainability matters to the business, but whether the business has the information it needs to act on it." },
      { type: "p", text: "This requires investment in data infrastructure and in people. Finance teams need to understand carbon accounting; operations teams need to see the environmental consequences of their choices in real time." },
      { type: "h2", text: "What leading organisations are doing differently" },
      { type: "list", items: [
        "Setting targets with clear, funded delivery pathways rather than aspirational end dates alone.",
        "Applying internal carbon prices to make emissions visible in capital decisions.",
        "Engaging suppliers as partners, sharing data and co-investing in reduction projects.",
        "Linking a meaningful portion of leadership remuneration to environmental outcomes.",
      ] },
      { type: "h2", text: "The road ahead" },
      { type: "p", text: "The organisations that thrive over the coming decade will be those that see sustainability not as a constraint but as a lens for identifying risk, efficiency and innovation. The transition will reward preparation — and expose those who have treated environmental performance as a communications exercise." },
    ],
  },
  {
    slug: "why-environmental-impact-assessments-matter",
    title: "Why Environmental Impact Assessments Matter",
    excerpt:
      "An environmental impact assessment is often seen as a regulatory hurdle. Done well, it is one of the most valuable design tools a project team has.",
    category: "Assessment",
    date: "2026-10-29",
    readingTime: 6,
    authorId: "amara-whitfield",
    image: { src: photos.alpineValley, alt: "A forested mountain valley beneath snow-dusted peaks" },
    featured: false,
    body: [
      { type: "p", text: "Environmental impact assessment (EIA) exists to ensure that decision-makers understand the likely environmental consequences of a development before they grant consent. Yet many project teams experience it as a box-ticking exercise that slows delivery and adds cost." },
      { type: "p", text: "This perception misses the point. When an assessment begins early and is integrated with design, it becomes a powerful tool for identifying constraints, avoiding harm and building better projects." },
      { type: "h2", text: "Early insight, lower risk" },
      { type: "p", text: "The cost of accommodating an environmental constraint rises sharply as design progresses. A protected habitat identified at feasibility stage may require a modest route adjustment; the same discovery after detailed design can mean months of delay and significant redesign." },
      { type: "quote", text: "The best mitigation is the impact that never happens because the design avoided it." },
      { type: "h2", text: "Building trust with communities" },
      { type: "p", text: "A transparent, rigorous assessment process also provides a framework for genuine engagement. Communities are more likely to support projects when they can see that concerns have been taken seriously and reflected in the design." },
      { type: "list", items: [
        "Scope early and proportionately, agreeing priorities with regulators.",
        "Integrate environmental specialists into design teams from the outset.",
        "Treat mitigation as part of the design brief, not an afterthought.",
        "Commit to monitoring — and publish what you find.",
      ] },
      { type: "p", text: "Environmental impact assessment, approached in this way, does not slow good projects down. It helps them succeed." },
    ],
  },
  {
    slug: "business-case-for-renewable-energy",
    title: "The Business Case for Renewable Energy",
    excerpt:
      "Renewable energy is no longer just the responsible choice — for many organisations, it is the economically rational one. Here is how to build the case.",
    category: "Energy",
    date: "2026-10-07",
    readingTime: 7,
    authorId: "marcus-chen",
    image: { src: photos.solarField, alt: "A row of solar panels on green grass beneath a bright blue sky" },
    featured: false,
    body: [
      { type: "p", text: "The economics of renewable energy have changed dramatically. Solar and wind are now among the lowest-cost sources of new electricity generation in much of the world, and storage technologies are following a similar trajectory." },
      { type: "p", text: "For energy-intensive organisations, this creates an opportunity to reduce emissions while improving cost predictability and resilience." },
      { type: "h2", text: "Beyond the unit price" },
      { type: "p", text: "A robust business case considers more than the cost per kilowatt-hour. It accounts for exposure to price volatility, the value of on-site resilience, potential carbon pricing, customer expectations and the cost of capital for organisations with strong environmental credentials." },
      { type: "quote", text: "Price stability can be worth as much as the headline saving." },
      { type: "h2", text: "Choosing the right route" },
      { type: "list", items: [
        "On-site generation offers direct savings and visible commitment, but is limited by space and demand profile.",
        "Power purchase agreements provide scale and price certainty, with contractual complexity to manage.",
        "Green tariffs are simple to adopt, though they vary considerably in their additionality.",
        "Storage and flexibility can unlock value from time-of-use pricing and grid services.",
      ] },
      { type: "p", text: "The right answer is usually a portfolio approach, developed through careful analysis of demand, site conditions and risk appetite." },
    ],
  },
  {
    slug: "navigating-the-evolving-esg-landscape",
    title: "Navigating the Evolving ESG Landscape",
    excerpt:
      "With reporting standards converging and regulators tightening scrutiny, ESG is entering a new phase. What should organisations prioritise now?",
    category: "ESG & Reporting",
    date: "2026-09-16",
    readingTime: 9,
    authorId: "sofia-lindqvist",
    image: { src: photos.documents, alt: "Hands reviewing printed reports beside a laptop on a desk" },
    featured: false,
    body: [
      { type: "p", text: "ESG reporting has been characterised by a proliferation of frameworks, ratings and voluntary standards. For many organisations, the result has been reporting fatigue — significant effort spent producing disclosures with uncertain value." },
      { type: "p", text: "That landscape is consolidating. Global baseline standards and mandatory regional requirements are bringing greater consistency, but also greater accountability." },
      { type: "h2", text: "From voluntary to verified" },
      { type: "p", text: "As disclosure becomes mandatory and subject to assurance, the quality of underlying data becomes critical. Estimates and manual processes that were acceptable in voluntary reporting may not withstand external scrutiny." },
      { type: "quote", text: "If a number cannot be traced back to its source, it should not be in the annual report." },
      { type: "h2", text: "Priorities for the year ahead" },
      { type: "list", items: [
        "Map which standards apply to your organisation and where requirements overlap.",
        "Conduct a double materiality assessment to focus reporting on what matters.",
        "Invest in data systems, definitions and controls fit for assurance.",
        "Review public claims for evidence, consistency and balance.",
      ] },
      { type: "p", text: "Handled well, the new reporting environment is an opportunity: a chance to build credibility with investors and to use better data to make better decisions." },
    ],
  },
  {
    slug: "building-climate-resilient-organisations",
    title: "Building Climate-Resilient Organisations",
    excerpt:
      "Physical climate risks are no longer distant projections. Resilient organisations are identifying exposure now and adapting before disruption arrives.",
    category: "Climate",
    date: "2026-08-25",
    readingTime: 7,
    authorId: "daniel-okafor",
    image: { src: photos.layeredRidges, alt: "Layered mountain ridges fading into a warm sunset haze" },
    featured: false,
    body: [
      { type: "p", text: "Extreme heat, flooding, drought and storms are already affecting operations, workforces and supply chains around the world. Even organisations with ambitious decarbonisation plans must prepare for a climate that is changing." },
      { type: "h2", text: "Understanding exposure" },
      { type: "p", text: "Resilience begins with understanding where an organisation is exposed. This means mapping physical hazards against specific assets, suppliers and logistics routes — and considering how those hazards may evolve under different warming scenarios." },
      { type: "quote", text: "Resilience is not a single investment. It is a capability built into how an organisation plans, procures and operates." },
      { type: "h2", text: "Adaptive pathways" },
      { type: "p", text: "Given uncertainty about the pace of change, adaptive pathways allow organisations to act now on low-regret measures while defining trigger points for larger future investments." },
      { type: "list", items: [
        "Integrate climate risk into enterprise risk management and capital planning.",
        "Engage critical suppliers on their own exposure and contingency plans.",
        "Prioritise nature-based solutions that deliver multiple benefits.",
        "Review insurance arrangements in light of changing risk profiles.",
      ] },
      { type: "p", text: "The organisations that invest in resilience today will protect value, maintain continuity and earn the confidence of stakeholders in an increasingly volatile world." },
    ],
  },
  {
    slug: "nature-positive-business",
    title: "What ‘Nature-Positive’ Means for Business",
    excerpt:
      "Biodiversity is following carbon onto the boardroom agenda. A practical guide to measuring, managing and disclosing nature-related impacts.",
    category: "Strategy",
    date: "2026-07-30",
    readingTime: 6,
    authorId: "amara-whitfield",
    image: { src: photos.seedlingPots, alt: "Young green seedlings sprouting in small black pots, seen from above" },
    featured: false,
    body: [
      { type: "p", text: "For years, climate change dominated corporate environmental agendas. Now, biodiversity loss is receiving comparable attention from regulators, investors and the public — and with good reason. Every economy depends on functioning ecosystems." },
      { type: "h2", text: "Dependencies and impacts" },
      { type: "p", text: "A nature-positive approach starts by understanding both how a business depends on nature — for water, raw materials, pollination or flood protection — and how its activities affect ecosystems." },
      { type: "quote", text: "You cannot manage what you have never mapped." },
      { type: "h2", text: "Practical first steps" },
      { type: "list", items: [
        "Screen operations and supply chains for proximity to sensitive ecosystems.",
        "Prioritise locations where dependencies and impacts are most material.",
        "Apply the mitigation hierarchy: avoid, minimise, restore, then offset.",
        "Prepare for emerging nature-related disclosure frameworks.",
      ] },
      { type: "p", text: "Nature-positive is an ambitious goal, but it is grounded in a simple principle: leave ecosystems in a better state than you found them." },
    ],
  },
];

export const articleCategories: ArticleCategory[] = [
  "Strategy",
  "Climate",
  "ESG & Reporting",
  "Energy",
  "Assessment",
];

const byDateDesc = (a: Article, b: Article) => b.date.localeCompare(a.date);

export const getArticles = () => [...articles].sort(byDateDesc);
export const getFeaturedArticle = () => articles.find((a) => a.featured) ?? getArticles()[0];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const getRelatedArticles = (article: Article, limit = 3) => {
  const same = getArticles().filter((a) => a.slug !== article.slug && a.category === article.category);
  const rest = getArticles().filter((a) => a.slug !== article.slug && a.category !== article.category);
  return [...same, ...rest].slice(0, limit);
};

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
