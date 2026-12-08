import { photos } from "../images";
import type { Service } from "../types";

export const services: Service[] = [
  {
    slug: "environmental-consulting",
    number: "01",
    title: "Environmental Consulting",
    shortTitle: "Consulting",
    summary:
      "Independent, evidence-led advice that helps leadership teams understand their environmental position and act on it with confidence.",
    description:
      "Environmental questions rarely arrive neatly packaged. A planning objection, a new supplier requirement or a board-level net-zero commitment can each expose gaps in data, governance and capability. Our consultants combine scientific depth with commercial fluency to clarify what matters, what it will cost and what to do next — then stay alongside your team as decisions become action.",
    icon: "compass",
    image: { src: photos.riverForest, alt: "A calm river winding through a dense conifer forest under soft morning cloud" },
    featured: true,
    challenges: [
      { title: "Fragmented environmental data", text: "Information sits across facilities, spreadsheets and contractors, making it hard to form a reliable view of performance." },
      { title: "Competing priorities", text: "Environmental objectives must be balanced against cost, operations and growth — without a clear way to weigh them." },
      { title: "Limited in-house expertise", text: "Teams are asked to own sustainability outcomes without the specialist knowledge or time to deliver them." },
    ],
    methodology: [
      { title: "Diagnostic review", text: "A structured assessment of your operations, obligations and existing data to establish a defensible baseline." },
      { title: "Opportunity mapping", text: "We identify where environmental improvement and business value align, and prioritise by impact and feasibility." },
      { title: "Advisory roadmap", text: "A sequenced plan with owners, budgets and milestones, designed to be adopted rather than filed away." },
      { title: "Embedded support", text: "Ongoing access to specialists as your team moves from plan to delivery." },
    ],
    outcomes: [
      "A clear, evidence-based picture of environmental performance",
      "Prioritised actions with costed business cases",
      "Stronger internal capability and governance",
      "Confidence when engaging regulators, investors and communities",
    ],
    related: ["sustainability-strategy", "environmental-compliance", "esg-consulting"],
  },
  {
    slug: "sustainability-strategy",
    number: "02",
    title: "Sustainability Strategy",
    shortTitle: "Strategy",
    summary:
      "Long-term strategies that turn environmental ambition into targets, pathways and investment decisions your organisation can deliver.",
    description:
      "A credible sustainability strategy is not a statement of values — it is an operating plan. We help organisations set science-aligned targets, model decarbonisation pathways, and translate both into capital plans, procurement policies and performance incentives. The result is a strategy that withstands scrutiny from investors and regulators and that your people can actually execute.",
    icon: "sprout",
    image: { src: photos.workshop, alt: "A strategy workshop with colleagues gathered around a table covered in sticky notes" },
    featured: true,
    challenges: [
      { title: "Targets without pathways", text: "Public commitments have been made, but the route to achieving them remains unclear or unfunded." },
      { title: "Stakeholder pressure", text: "Customers, investors and employees expect visible progress and transparent reporting." },
      { title: "Uncertain trade-offs", text: "It is difficult to compare the cost, risk and impact of different interventions over time." },
    ],
    methodology: [
      { title: "Materiality and baseline", text: "We identify the environmental issues most significant to your business and stakeholders, and quantify today’s position." },
      { title: "Scenario modelling", text: "Alternative pathways are modelled against cost, carbon and risk so leadership can choose with full visibility." },
      { title: "Target architecture", text: "We design interim and long-term targets aligned with recognised frameworks and sector benchmarks." },
      { title: "Integration", text: "The strategy is embedded into budgets, governance and incentives — where it begins to change decisions." },
    ],
    outcomes: [
      "Board-approved targets with a funded delivery pathway",
      "A strategy aligned with recognised frameworks",
      "Clear accountability across business units",
      "A compelling narrative for investors and customers",
    ],
    related: ["climate-risk-advisory", "esg-consulting", "renewable-energy-advisory"],
  },
  {
    slug: "environmental-impact-assessment",
    number: "03",
    title: "Environmental Impact Assessment",
    shortTitle: "Impact Assessment",
    summary:
      "Rigorous assessments that identify, predict and mitigate the environmental effects of development — and support confident consenting decisions.",
    description:
      "From early feasibility through to post-consent monitoring, our assessment teams evaluate how proposed developments will interact with ecology, water, air, landscape and communities. We design proportionate surveys, build robust evidence, and work with engineers to design out harm early — reducing consenting risk and producing better projects.",
    icon: "file-search",
    image: { src: photos.soilWork, alt: "An environmental specialist kneeling to examine soil and young plants in a field" },
    featured: true,
    challenges: [
      { title: "Consenting risk", text: "Incomplete or poorly scoped assessments can delay approvals and invite legal challenge." },
      { title: "Sensitive receptors", text: "Projects near protected habitats, watercourses or communities require careful, defensible analysis." },
      { title: "Late-stage redesign", text: "Environmental constraints discovered late are costly to accommodate." },
    ],
    methodology: [
      { title: "Screening and scoping", text: "We determine assessment requirements early and agree a proportionate scope with authorities." },
      { title: "Baseline surveys", text: "Ecological, hydrological, air quality and landscape surveys establish existing conditions." },
      { title: "Impact prediction", text: "Effects are modelled and evaluated for significance, including cumulative impacts." },
      { title: "Mitigation and monitoring", text: "We design practical mitigation and the monitoring regimes that demonstrate it is working." },
    ],
    outcomes: [
      "Robust environmental statements that support consent",
      "Earlier identification of constraints and opportunities",
      "Mitigation designed into the project, not bolted on",
      "Constructive relationships with regulators and communities",
    ],
    related: ["environmental-compliance", "environmental-consulting", "climate-risk-advisory"],
  },
  {
    slug: "climate-risk-advisory",
    number: "04",
    title: "Climate Risk & Advisory",
    shortTitle: "Climate Risk",
    summary:
      "Assess physical and transition climate risks, quantify their financial implications, and build resilience into strategy and assets.",
    description:
      "Climate change is already reshaping supply chains, asset values and regulatory expectations. We help organisations understand exposure to physical hazards — heat, flood, drought, storm — alongside transition risks from policy, technology and market shifts. Our analysis is decision-ready: it informs capital allocation, insurance, disclosures and adaptation plans.",
    icon: "cloud-lightning",
    image: { src: photos.storm, alt: "A dark storm system forming over open farmland" },
    featured: true,
    challenges: [
      { title: "Hidden asset exposure", text: "Physical climate hazards are rarely mapped against specific sites and supply routes." },
      { title: "Disclosure requirements", text: "Climate-related reporting frameworks demand scenario analysis many teams have not done before." },
      { title: "Translating science to finance", text: "Climate projections need to be expressed in terms leadership and investors can act upon." },
    ],
    methodology: [
      { title: "Exposure screening", text: "Portfolio-wide screening of physical and transition risks across locations and value chains." },
      { title: "Scenario analysis", text: "Assessment under multiple warming and policy scenarios over short, medium and long horizons." },
      { title: "Financial quantification", text: "Risks and opportunities are translated into potential financial impacts." },
      { title: "Resilience planning", text: "Prioritised adaptation measures and governance arrangements to manage risk over time." },
    ],
    outcomes: [
      "A clear view of material climate risks and opportunities",
      "Disclosure-ready scenario analysis",
      "Prioritised investment in adaptation and resilience",
      "Climate considerations embedded in enterprise risk management",
    ],
    related: ["sustainability-strategy", "esg-consulting", "environmental-impact-assessment"],
  },
  {
    slug: "esg-consulting",
    number: "05",
    title: "ESG Consulting",
    shortTitle: "ESG",
    summary:
      "Practical ESG frameworks, data systems and reporting that meet investor expectations and evolving regulatory standards.",
    description:
      "ESG has moved from voluntary narrative to regulated disclosure. We help organisations navigate overlapping frameworks, build the data infrastructure needed for reliable reporting, and prepare for external assurance. Crucially, we connect ESG performance back to strategy, so reporting reflects genuine progress rather than presentation.",
    icon: "scale",
    image: { src: photos.analytics, alt: "A laptop displaying performance charts on a desk" },
    featured: true,
    challenges: [
      { title: "Framework fatigue", text: "Multiple reporting standards and ratings create duplication and confusion." },
      { title: "Data quality", text: "ESG metrics often rely on manual processes that will not withstand assurance." },
      { title: "Greenwashing risk", text: "Claims that outpace evidence expose organisations to reputational and legal risk." },
    ],
    methodology: [
      { title: "Framework mapping", text: "We map your obligations and priorities across reporting frameworks to avoid duplicated effort." },
      { title: "Materiality assessment", text: "Double materiality analysis identifies the issues that matter to stakeholders and to enterprise value." },
      { title: "Data and controls", text: "We design data flows, definitions and controls fit for external assurance." },
      { title: "Reporting and engagement", text: "Clear, balanced disclosures and preparation for investor and ratings engagement." },
    ],
    outcomes: [
      "Assurance-ready ESG data and controls",
      "Reporting aligned with applicable standards",
      "Reduced greenwashing exposure",
      "Better-informed investor relationships",
    ],
    related: ["sustainability-strategy", "climate-risk-advisory", "environmental-compliance"],
  },
  {
    slug: "environmental-compliance",
    number: "06",
    title: "Environmental Compliance",
    shortTitle: "Compliance",
    summary:
      "Stay ahead of environmental regulation with audits, permitting support and management systems that reduce risk and build trust.",
    description:
      "Environmental regulation is becoming more demanding, more data-driven and more actively enforced. We help organisations understand their obligations, secure and maintain permits, and implement management systems that make compliance routine rather than reactive. Where issues arise, we provide calm, technical support to resolve them.",
    icon: "shield-check",
    image: { src: photos.lab, alt: "Laboratory glassware arranged on a clean white bench" },
    featured: true,
    challenges: [
      { title: "Evolving obligations", text: "New legislation and stricter permit conditions are difficult to track across multiple sites." },
      { title: "Enforcement exposure", text: "Breaches can lead to fines, operational restrictions and reputational damage." },
      { title: "Inconsistent systems", text: "Compliance processes vary between facilities and depend on individual knowledge." },
    ],
    methodology: [
      { title: "Compliance audit", text: "A site-by-site review of legal obligations, permit conditions and current performance." },
      { title: "Gap analysis", text: "Risks are prioritised and practical corrective actions defined." },
      { title: "Systems implementation", text: "We design or strengthen environmental management systems aligned with recognised standards." },
      { title: "Ongoing assurance", text: "Periodic reviews, regulatory horizon scanning and training keep compliance current." },
    ],
    outcomes: [
      "Reduced regulatory and enforcement risk",
      "Consistent compliance processes across sites",
      "Readiness for certification and external audit",
      "Constructive regulator relationships",
    ],
    related: ["environmental-impact-assessment", "environmental-consulting", "waste-resource-efficiency"],
  },
  {
    slug: "renewable-energy-advisory",
    number: "07",
    title: "Renewable Energy Advisory",
    shortTitle: "Renewables",
    summary:
      "Independent guidance on on-site generation, power purchase agreements and energy strategy for a lower-carbon, more resilient operation.",
    description:
      "Energy is often the largest lever in an organisation’s decarbonisation pathway. We provide technology-neutral advice on solar, wind, storage, heat and procurement options — assessing feasibility, cost and carbon impact — and support the transition from first study through procurement to operation.",
    icon: "sun",
    image: { src: photos.windSolar, alt: "A wind turbine rising above rows of solar panels against a clear blue sky" },
    featured: false,
    challenges: [
      { title: "Complex options", text: "On-site generation, storage and offsite agreements each carry different risks and benefits." },
      { title: "Volatile energy markets", text: "Price volatility makes long-term energy decisions difficult to evaluate." },
      { title: "Grid and site constraints", text: "Connection capacity, planning and land availability can limit options." },
    ],
    methodology: [
      { title: "Energy baseline", text: "Analysis of current consumption, tariffs and carbon intensity across sites." },
      { title: "Options appraisal", text: "Technical and financial assessment of renewable generation and procurement routes." },
      { title: "Procurement support", text: "Market engagement, tender design and contract review for projects and agreements." },
      { title: "Performance tracking", text: "Monitoring of generation, savings and carbon outcomes post-commissioning." },
    ],
    outcomes: [
      "A clear, costed renewable energy roadmap",
      "Reduced exposure to energy price volatility",
      "Measurable reductions in operational emissions",
      "Confidence in procurement and contract decisions",
    ],
    related: ["sustainability-strategy", "climate-risk-advisory", "waste-resource-efficiency"],
  },
  {
    slug: "waste-resource-efficiency",
    number: "08",
    title: "Waste Management & Resource Efficiency",
    shortTitle: "Resource Efficiency",
    summary:
      "Circular strategies that reduce waste, conserve resources and uncover savings across operations and supply chains.",
    description:
      "Waste is a signal of inefficiency. We analyse material flows to find where resources are lost, then design practical interventions — from process redesign and packaging changes to reuse partnerships and improved segregation. The result is lower environmental impact and, frequently, a meaningful reduction in operating cost.",
    icon: "recycle",
    image: { src: photos.recycling, alt: "Colour-coded compost, waste and recycling bins standing side by side" },
    featured: false,
    challenges: [
      { title: "Rising disposal costs", text: "Landfill taxes and waste contracts represent a growing and often unmanaged cost." },
      { title: "Limited visibility", text: "Few organisations understand where and why materials become waste." },
      { title: "Producer responsibility", text: "Extended producer responsibility schemes are shifting costs onto brand owners." },
    ],
    methodology: [
      { title: "Material flow analysis", text: "Mapping inputs, outputs and losses across processes and sites." },
      { title: "Circular opportunities", text: "Identifying reduction, reuse, recycling and recovery options by value and feasibility." },
      { title: "Implementation", text: "Supporting process changes, supplier engagement and waste contract optimisation." },
      { title: "Tracking and reporting", text: "Establishing metrics that capture diversion, intensity and cost savings." },
    ],
    outcomes: [
      "Reduced waste volumes and disposal costs",
      "Higher landfill diversion and material recovery",
      "Lower embodied and operational emissions",
      "Readiness for producer responsibility obligations",
    ],
    related: ["environmental-compliance", "renewable-energy-advisory", "environmental-consulting"],
  },
];

export const serviceGroups = [
  {
    id: "strategy-advisory",
    title: "Strategy & Advisory",
    text: "Setting direction: understanding where you stand, where you need to be, and how to get there credibly.",
    services: ["environmental-consulting", "sustainability-strategy", "esg-consulting"],
  },
  {
    id: "assessment-risk",
    title: "Assessment & Risk",
    text: "Building the evidence: rigorous analysis that de-risks development and satisfies regulators and investors.",
    services: ["environmental-impact-assessment", "climate-risk-advisory", "environmental-compliance"],
  },
  {
    id: "transition-operations",
    title: "Transition & Operations",
    text: "Delivering change: practical programmes that cut emissions, waste and cost across your operations.",
    services: ["renewable-energy-advisory", "waste-resource-efficiency"],
  },
] as const;

export const getServices = () => services;
export const getFeaturedServices = () => services.filter((s) => s.featured);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getRelatedServices = (service: Service) =>
  service.related
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s));
