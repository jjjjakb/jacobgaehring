import type { ServiceInput as Service } from "../lib/schemas";

/**
 * The four connected capability groups. GROW → BUILD → CONNECT → POSITION
 * forms one system: GROW sets direction, BUILD gives it structure, CONNECT
 * links the parts, POSITION resolves it into a clear external signal.
 */
export const services: Service[] = [
  {
    slug: "ecommerce",
    index: "01",
    title: "Grow",
    tagline: "E-commerce strategy, conversion, and lifecycle marketing.",
    summary:
      "Revenue comes from a store that converts and a customer base that returns. I design the e-commerce strategy, optimize the path to purchase, and build the retention loops that keep customers coming back.",
    capabilities: [
      "E-commerce strategy",
      "Conversion optimization",
      "Paid acquisition",
      "Customer retention",
      "Lifecycle marketing",
      "Email and SMS",
    ],
    process: [
      { step: "Audit", detail: "Map the current funnel, analytics, and drop-off points." },
      { step: "Prioritize", detail: "Identify the highest-leverage conversion and retention wins." },
      { step: "Implement", detail: "Ship store, campaign, and lifecycle changes." },
      { step: "Measure", detail: "Tie every change to revenue, conversion, and repeat rate." },
    ],
    relatedProjects: [],
    seo: {
      title: "E-commerce Strategy & Conversion — Grow",
      description:
        "E-commerce strategy, conversion optimization, paid acquisition, retention, and lifecycle marketing. Ideas carried through implementation.",
    },
  },
  {
    slug: "web-design-development",
    index: "02",
    title: "Build",
    tagline: "Web design, front-end development, and platform implementation.",
    summary:
      "A strategy is only as good as what ships. I design and build fast, accessible websites, landing pages, and storefronts — and handle the platform migrations and integrations underneath them.",
    capabilities: [
      "Web design",
      "Front-end development",
      "Landing pages",
      "E-commerce implementation",
      "Platform migrations",
      "Technical integrations",
    ],
    process: [
      { step: "Design", detail: "Shape the message, interface, and visual system." },
      { step: "Build", detail: "Implement with modern, maintainable front-end code." },
      { step: "Integrate", detail: "Connect commerce, CMS, and third-party platforms." },
      { step: "Launch", detail: "Migrate cleanly, preserve SEO, and verify performance." },
    ],
    relatedProjects: [],
    seo: {
      title: "Web Design & Development — Build",
      description:
        "Web design, front-end development, landing pages, e-commerce implementation, platform migrations, and technical integrations.",
    },
  },
  {
    slug: "marketing-systems",
    index: "03",
    title: "Connect",
    tagline: "CRM architecture, automation, and operational workflows.",
    summary:
      "Disconnected tools create manual work and lost data. I architect the CRM, automation, and integrations that connect marketing, sales, and operations into one system that runs on its own.",
    capabilities: [
      "CRM architecture",
      "Marketing automation",
      "Operational workflows",
      "API integrations",
      "Data synchronization",
      "Platform integrations",
    ],
    process: [
      { step: "Map", detail: "Document the customer journey and every system it touches." },
      { step: "Architect", detail: "Design the CRM and data model around real operations." },
      { step: "Automate", detail: "Build workflows, integrations, and data syncs." },
      { step: "Adopt", detail: "Make the system usable so the team actually runs on it." },
    ],
    relatedProjects: [],
    seo: {
      title: "CRM & Marketing Automation — Connect",
      description:
        "CRM architecture, marketing automation, operational workflows, API integrations, and data synchronization that connect your tools into one system.",
    },
  },
  {
    slug: "aeo",
    index: "04",
    title: "Position",
    tagline: "AEO, AI search visibility, and brand positioning.",
    summary:
      "Search is shifting from links to answers. I structure content, technical SEO, and brand positioning so your work is found, understood, and cited — by search engines and AI assistants alike.",
    capabilities: [
      "AEO",
      "AI search visibility",
      "SEO foundations",
      "Content structure",
      "Brand strategy",
      "Creative direction",
    ],
    process: [
      { step: "Research", detail: "Understand the questions your audience actually asks." },
      { step: "Structure", detail: "Organize content so answers are clear and citable." },
      { step: "Implement", detail: "Apply technical SEO, schema, and content systems." },
      { step: "Position", detail: "Resolve the brand into a clear, consistent external signal." },
    ],
    relatedProjects: [],
    seo: {
      title: "AEO & AI Search Visibility — Position",
      description:
        "Answer Engine Optimization, AI search visibility, SEO foundations, content structure, and brand strategy so your work gets found and cited.",
    },
  },
];

export const serviceBySlug = new Map(services.map((s) => [s.slug, s]));
