import { photos } from "../images";
import type { Project, ProjectCategory } from "../types";

/**
 * ILLUSTRATIVE PORTFOLIO CONTENT.
 * All case studies, clients and metrics below are fictional and exist to
 * demonstrate the website. They are not verified client results.
 */
export const projects: Project[] = [
  {
    slug: "sustainable-infrastructure-development",
    title: "Sustainable Infrastructure Development",
    category: "Infrastructure",
    location: "Rotterdam, Netherlands",
    year: "2025",
    industry: "Transport & Public Infrastructure",
    duration: "26 months",
    services: ["Environmental Impact Assessment", "Sustainability Strategy", "Environmental Compliance"],
    summary:
      "Embedding low-carbon design, biodiversity net gain and climate resilience into a new multi-modal transit corridor from first sketch to construction.",
    image: { src: photos.greenConstruction, alt: "A new glass tower rising beside construction cranes under a bright sky" },
    gallery: [
      { src: photos.architectureCurve, alt: "Curving facade of a contemporary building viewed from below" },
      { src: photos.pylons, alt: "Electricity pylons silhouetted against an orange sunset" },
      { src: photos.forestBridge, alt: "A timber footbridge leading into a dense green forest" },
    ],
    overview:
      "A regional transport authority set out to deliver a 14-kilometre transit corridor linking residential districts to the port economy. The ambition was not only to move people efficiently, but to create infrastructure that would leave the surrounding landscape measurably better than before construction began.",
    challenge:
      "The corridor crossed a sensitive wetland, two flood-prone districts and several areas of high community concern. Conventional design would have relied on carbon-intensive concrete structures, fragmented habitats, and drawn out the consenting process through objections.",
    strategy: [
      "Established a whole-life carbon budget for the corridor before design options were shortlisted.",
      "Integrated ecological baseline surveys with route optimisation to avoid the most valuable habitats.",
      "Designed a nature-based drainage strategy using bioswales and restored floodplain to manage peak rainfall.",
      "Created a community engagement programme that shaped landscaping and active-travel connections.",
    ],
    implementation: [
      "Supported engineers through value engineering to substitute low-carbon materials across structures.",
      "Developed the environmental statement and secured consent without a public inquiry.",
      "Produced a construction environmental management plan with real-time monitoring of noise, dust and water quality.",
      "Trained site teams and suppliers on environmental obligations and reporting.",
    ],
    outcomes: [
      { value: "38%", label: "Reduction in embodied carbon against the reference design" },
      { value: "12 ha", label: "Wetland and woodland habitat created or restored" },
      { value: "0", label: "Environmental enforcement notices during construction" },
    ],
    outcomeNarrative:
      "The corridor is now cited as a regional benchmark for low-carbon infrastructure, and the carbon budgeting approach has been adopted as standard practice for the authority’s capital programme.",
    featured: true,
  },
  {
    slug: "corporate-carbon-reduction-strategy",
    title: "Corporate Carbon Reduction Strategy",
    category: "Carbon & Climate",
    location: "London, United Kingdom",
    year: "2024",
    industry: "Financial & Professional Services",
    duration: "9 months",
    services: ["Sustainability Strategy", "ESG Consulting", "Climate Risk & Advisory"],
    summary:
      "A science-aligned net-zero pathway for a multinational services group, connecting carbon targets to procurement, property and investment decisions.",
    image: { src: photos.towers, alt: "Glass office towers seen from street level, converging toward the sky" },
    gallery: [
      { src: photos.officeGlass, alt: "An open-plan office with floor-to-ceiling glazing and natural light" },
      { src: photos.meeting, alt: "Colleagues discussing plans around a shared desk in a bright workspace" },
      { src: photos.industry, alt: "Industrial chimneys releasing smoke over a harbour at dusk" },
    ],
    overview:
      "A professional services group operating in 22 countries had committed publicly to net zero, but lacked a credible pathway, reliable emissions data or alignment between regional leadership teams.",
    challenge:
      "More than 80% of the group’s footprint sat within its supply chain and business travel, where data was sparse and influence limited. Investors were requesting evidence of progress, and clients were beginning to include climate criteria in tenders.",
    strategy: [
      "Rebuilt the group’s Scope 1, 2 and 3 inventory using spend, activity and supplier-specific data.",
      "Modelled three decarbonisation pathways against cost, risk and deliverability.",
      "Set near-term and long-term targets aligned with recognised science-based criteria.",
      "Designed a governance model linking regional targets to leadership incentives.",
    ],
    implementation: [
      "Launched a supplier engagement programme prioritising the 150 highest-emitting suppliers.",
      "Introduced a travel policy and internal carbon price to inform decisions.",
      "Developed a property roadmap covering energy efficiency, renewable electricity and lease standards.",
      "Built a reporting dashboard to track progress quarterly at board level.",
    ],
    outcomes: [
      { value: "−31%", label: "Absolute emissions within two years of strategy adoption" },
      { value: "64%", label: "Of supplier spend covered by engagement programme" },
      { value: "100%", label: "Renewable electricity across owned and leased offices" },
    ],
    outcomeNarrative:
      "The strategy gave the group a defensible position with investors and clients, and transformed carbon from a reporting exercise into a factor in everyday commercial decisions.",
    featured: true,
  },
  {
    slug: "renewable-energy-transition",
    title: "Renewable Energy Transition",
    category: "Energy Transition",
    location: "Aarhus, Denmark",
    year: "2025",
    industry: "Food & Beverage Manufacturing",
    duration: "18 months",
    services: ["Renewable Energy Advisory", "Sustainability Strategy"],
    summary:
      "Transitioning a heat-intensive manufacturer to renewable power and electrified process heat while protecting production reliability.",
    image: { src: photos.windOffshore, alt: "Offshore wind turbines standing in calm blue water" },
    gallery: [
      { src: photos.windHills, alt: "Wind turbines along a ridge of rolling green hills" },
      { src: photos.solarAerial, alt: "Aerial view of a large solar farm beside a country road" },
      { src: photos.electrician, alt: "An electrician in a hard hat working on electrical equipment" },
    ],
    overview:
      "A family-owned food manufacturer with four production sites wanted to eliminate fossil fuels from its operations within a decade, without compromising the strict temperature control its products require.",
    challenge:
      "Gas-fired boilers supplied the majority of process heat, grid connection capacity was constrained, and the business had no experience procuring long-term power agreements.",
    strategy: [
      "Completed a site-by-site energy and heat demand analysis at fifteen-minute resolution.",
      "Appraised heat pumps, electric boilers, thermal storage and biomass against cost and carbon.",
      "Assessed on-site solar potential and structured a corporate power purchase agreement for offshore wind.",
      "Worked with the network operator to plan phased grid capacity upgrades.",
    ],
    implementation: [
      "Managed the tender for a 12 MW wind power purchase agreement.",
      "Supported installation of industrial heat pumps with thermal storage at the largest site.",
      "Commissioned 3.4 MWp of rooftop and ground-mounted solar across two sites.",
      "Set up live energy monitoring and a carbon tracking dashboard for operations teams.",
    ],
    outcomes: [
      { value: "72%", label: "Reduction in operational (Scope 1 & 2) emissions" },
      { value: "3.4 MWp", label: "On-site solar generation commissioned" },
      { value: "19%", label: "Lower energy cost volatility versus the previous contract" },
    ],
    outcomeNarrative:
      "The manufacturer now sources the majority of its energy from renewables and has a costed plan to retire its final gas boilers by the end of the decade.",
    featured: true,
  },
  {
    slug: "environmental-impact-assessment",
    title: "Environmental Impact Assessment",
    category: "Impact Assessment",
    location: "Scottish Highlands, United Kingdom",
    year: "2023",
    industry: "Water & Utilities",
    duration: "14 months",
    services: ["Environmental Impact Assessment", "Environmental Compliance"],
    summary:
      "A comprehensive assessment for a pumped-storage hydro scheme in a landscape of exceptional ecological and cultural value.",
    image: { src: photos.lakeMountains, alt: "A still turquoise lake surrounded by forested mountain slopes" },
    gallery: [
      { src: photos.waterfall, alt: "A tall waterfall falling through lush green forest beneath a stone bridge" },
      { src: photos.alpineValley, alt: "A wide mountain valley with snow-capped peaks and evergreen forest" },
      { src: photos.soilTrowel, alt: "A gardening trowel resting in dark, rich soil" },
    ],
    overview:
      "A utility developer proposed a pumped-storage hydro scheme to balance renewable generation on the grid. The site lay within a designated landscape, close to protected freshwater habitats and an area valued by local communities and visitors.",
    challenge:
      "The scheme needed to demonstrate that construction and operation would not compromise protected species, water quality or landscape character — and to do so in a way that withstood intense public and regulatory scrutiny.",
    strategy: [
      "Agreed a proportionate but thorough scope with regulators and statutory consultees.",
      "Designed two seasons of ecological, hydrological and ornithological surveys.",
      "Used landscape and visual modelling to refine the layout of above-ground structures.",
      "Worked with engineers to adjust tunnel spoil management and construction access routes.",
    ],
    implementation: [
      "Delivered the environmental statement and non-technical summary for public consultation.",
      "Prepared a habitats regulations assessment for protected freshwater species.",
      "Developed an outline environmental management plan with clear monitoring commitments.",
      "Supported the developer through examination and responded to consultee queries.",
    ],
    outcomes: [
      { value: "1,200 GWh", label: "Annual storage capacity supporting grid decarbonisation" },
      { value: "−45%", label: "Reduction in visible above-ground infrastructure through redesign" },
      { value: "100%", label: "Of statutory consultees satisfied with mitigation proposals" },
    ],
    outcomeNarrative:
      "The scheme received consent with conditions reflecting the mitigation set out in the assessment, providing long-term storage capacity while safeguarding a sensitive landscape.",
    featured: true,
  },
  {
    slug: "campus-solar-decarbonisation",
    title: "University Campus Decarbonisation",
    category: "Energy Transition",
    location: "Melbourne, Australia",
    year: "2024",
    industry: "Higher Education",
    duration: "12 months",
    services: ["Renewable Energy Advisory", "Sustainability Strategy"],
    summary:
      "A campus-wide energy masterplan combining rooftop solar, battery storage and building retrofits for a leading research university.",
    image: { src: photos.solarRooftop, alt: "Rows of solar panels across a rooftop at sunset" },
    gallery: [
      { src: photos.solarInstall, alt: "Gloved hands installing a solar panel" },
      { src: photos.solarGrass, alt: "Solar panels set into a green lawn" },
      { src: photos.modernHouse, alt: "A contemporary building with large windows surrounded by mature trees" },
    ],
    overview:
      "A research university with over 120 buildings wanted to reach carbon-neutral operations while using its campus as a living laboratory for students and researchers.",
    challenge:
      "The estate varied from heritage buildings to modern laboratories, each with different energy profiles, constraints and stakeholders.",
    strategy: [
      "Developed building-level energy profiles and retrofit priorities.",
      "Mapped rooftop solar potential using structural and shading analysis.",
      "Modelled battery storage for peak demand reduction and resilience.",
      "Created a funding plan blending capital budgets, green finance and grants.",
    ],
    implementation: [
      "Phased installation of rooftop solar across 38 buildings.",
      "Supported procurement of a campus battery system.",
      "Designed a student research programme using live energy data.",
      "Established a sustainability governance board with academic representation.",
    ],
    outcomes: [
      { value: "4.8 MWp", label: "Rooftop solar capacity planned across the estate" },
      { value: "−41%", label: "Projected reduction in grid electricity demand" },
      { value: "38", label: "Buildings included in the first delivery phase" },
    ],
    outcomeNarrative:
      "The masterplan has become the backbone of the university’s climate commitments and a teaching resource for its engineering and environmental science faculties.",
    featured: false,
  },
  {
    slug: "circular-manufacturing-programme",
    title: "Circular Manufacturing Programme",
    category: "Resource Efficiency",
    location: "Lyon, France",
    year: "2023",
    industry: "Consumer Goods Manufacturing",
    duration: "10 months",
    services: ["Waste Management & Resource Efficiency", "Environmental Compliance"],
    summary:
      "Redesigning material flows at three manufacturing plants to cut waste, recover value and prepare for producer responsibility rules.",
    image: { src: photos.recyclingBins, alt: "A row of brightly coloured recycling bins against a pale wall" },
    gallery: [
      { src: photos.seedlingRows, alt: "Young seedlings growing in neat rows of dark soil" },
      { src: photos.teamTable, alt: "A team reviewing plans together around a long table" },
      { src: photos.wheatSunset, alt: "A golden field at sunset under a clear sky" },
    ],
    overview:
      "A household goods manufacturer faced rising waste disposal costs and incoming packaging regulations that would make it financially responsible for the end-of-life of its products.",
    challenge:
      "Waste data was inconsistent between sites, and no single team owned the problem. Packaging decisions were made by marketing teams without visibility of downstream costs.",
    strategy: [
      "Conducted a material flow analysis across three plants and the distribution network.",
      "Identified quick wins in segregation, offcut reuse and supplier take-back.",
      "Worked with packaging teams to redesign key product lines for recyclability.",
      "Built a business case linking circular initiatives to cost and compliance benefits.",
    ],
    implementation: [
      "Introduced standardised waste segregation and data capture at every site.",
      "Negotiated reuse partnerships for production offcuts with local businesses.",
      "Launched recyclable packaging for the company’s top-selling product range.",
      "Renegotiated waste contracts based on improved material quality.",
    ],
    outcomes: [
      { value: "87%", label: "Landfill diversion rate, up from 54%" },
      { value: "−22%", label: "Reduction in total waste generated per unit produced" },
      { value: "€1.1M", label: "Annual savings from reduced disposal and recovered materials" },
    ],
    outcomeNarrative:
      "Circularity is now embedded in product development criteria, and the company is well positioned for producer responsibility requirements.",
    featured: false,
  },
  {
    slug: "coastal-climate-resilience",
    title: "Coastal Climate Resilience Plan",
    category: "Carbon & Climate",
    location: "Cape Town, South Africa",
    year: "2025",
    industry: "Local Government",
    duration: "16 months",
    services: ["Climate Risk & Advisory", "Environmental Consulting"],
    summary:
      "A climate adaptation plan protecting coastal communities, infrastructure and ecosystems from rising seas and intensifying storms.",
    image: { src: photos.ocean, alt: "A powerful ocean wave curling under a dusky sky" },
    gallery: [
      { src: photos.forestCoast, alt: "Aerial view where dense forest meets bright turquoise water" },
      { src: photos.cliffSunrise, alt: "Green clifftops under a dramatic sunrise sky" },
      { src: photos.leaves, alt: "Close-up of dense green leaves" },
    ],
    overview:
      "A coastal municipality needed a long-term plan to manage increasing flood, erosion and storm risks affecting homes, transport links and important coastal habitats.",
    challenge:
      "Climate projections carried significant uncertainty, budgets were limited, and communities held strongly differing views on which areas should be protected.",
    strategy: [
      "Mapped coastal hazards under multiple sea-level rise scenarios to 2100.",
      "Assessed vulnerability of assets, communities and ecosystems.",
      "Developed adaptive pathways combining engineered and nature-based solutions.",
      "Ran participatory workshops to agree priorities with residents.",
    ],
    implementation: [
      "Prioritised dune restoration and wetland creation as first-phase measures.",
      "Defined trigger points for future investment as conditions change.",
      "Supported funding applications to national resilience programmes.",
      "Established monitoring to track shoreline change and adaptation performance.",
    ],
    outcomes: [
      { value: "9 km", label: "Of coastline covered by adaptive management plans" },
      { value: "3,400", label: "Homes within areas benefiting from first-phase measures" },
      { value: "60 ha", label: "Of dune and wetland habitat proposed for restoration" },
    ],
    outcomeNarrative:
      "The plan gives the municipality a flexible, evidence-based route to protecting communities while strengthening the natural systems that buffer the coast.",
    featured: false,
  },
];

export const projectCategories: ProjectCategory[] = [
  "Infrastructure",
  "Carbon & Climate",
  "Energy Transition",
  "Impact Assessment",
  "Resource Efficiency",
];

export const getProjects = () => projects;
export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getRelatedProjects = (project: Project, limit = 3) => {
  const sameCategory = projects.filter((p) => p.slug !== project.slug && p.category === project.category);
  const others = projects.filter((p) => p.slug !== project.slug && p.category !== project.category);
  return [...sameCategory, ...others].slice(0, limit);
};
