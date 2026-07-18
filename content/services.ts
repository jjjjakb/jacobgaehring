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

/**
 * Sub-services — the granular, dedicated service pages from the original site.
 * Each lives under one of the four clusters above via its `parent` slug, so the
 * clusters stay intact while the individual offerings get their own pages and
 * URLs (e.g. /services/shopify-development).
 */
export const subServices: Service[] = [
  // ---- 01 / Grow ----
  {
    slug: "ecommerce-strategy",
    index: "01.1",
    parent: "ecommerce",
    title: "E-commerce Strategy & Optimization",
    tagline: "A clear plan for a store that converts and compounds.",
    summary:
      "Growth starts with knowing where the leverage is. I audit the funnel, analytics, and customer journey, then prioritize the conversion and retention changes that move revenue — and carry them through implementation.",
    capabilities: [
      "Funnel & analytics audit",
      "Conversion research",
      "Prioritized roadmap",
      "A/B testing direction",
      "Retention strategy",
      "Measurement plan",
    ],
    process: [
      { step: "Audit", detail: "Map the current funnel, traffic, and drop-off points." },
      { step: "Prioritize", detail: "Rank opportunities by revenue impact and effort." },
      { step: "Implement", detail: "Ship the highest-leverage changes first." },
      { step: "Measure", detail: "Tie each change to conversion and repeat rate." },
    ],
    relatedProjects: [],
    seo: {
      title: "E-commerce Strategy & Optimization",
      description:
        "E-commerce strategy and optimization: funnel audits, conversion research, prioritized roadmaps, and retention strategy carried through implementation.",
    },
  },
  {
    slug: "shopify-development",
    index: "01.2",
    parent: "ecommerce",
    title: "Shopify Development",
    tagline: "Fast, maintainable Shopify storefronts and themes.",
    summary:
      "I build and customize Shopify storefronts — themes, templates, sections, and app integrations — so the store is fast, on-brand, and easy to run. From new builds to migrations onto Shopify.",
    capabilities: [
      "Custom theme development",
      "Liquid templates & sections",
      "Store setup & configuration",
      "App evaluation & integration",
      "Checkout & cart optimization",
      "Migration onto Shopify",
    ],
    process: [
      { step: "Plan", detail: "Define the catalog, templates, and integrations needed." },
      { step: "Build", detail: "Develop the theme and configure the store." },
      { step: "Integrate", detail: "Connect apps, payments, shipping, and analytics." },
      { step: "Launch", detail: "Migrate data, preserve SEO, and verify performance." },
    ],
    relatedProjects: [],
    seo: {
      title: "Shopify Development",
      description:
        "Shopify development: custom themes, Liquid templates, app integrations, checkout optimization, and migrations onto Shopify.",
    },
  },
  {
    slug: "woocommerce-development",
    index: "01.3",
    parent: "ecommerce",
    title: "WooCommerce Development",
    tagline: "Flexible WordPress-native commerce.",
    summary:
      "For stores that need the flexibility of WordPress, I build and optimize WooCommerce — custom themes, product architecture, and the plugins and integrations that keep it fast and manageable.",
    capabilities: [
      "Custom WooCommerce themes",
      "Product & catalog architecture",
      "Plugin selection & configuration",
      "Payment & shipping setup",
      "Performance optimization",
      "WooCommerce migrations",
    ],
    process: [
      { step: "Plan", detail: "Scope the catalog, checkout, and integration needs." },
      { step: "Build", detail: "Develop the theme and configure WooCommerce." },
      { step: "Optimize", detail: "Tune performance, SEO, and conversion paths." },
      { step: "Support", detail: "Keep the store secure, fast, and up to date." },
    ],
    relatedProjects: [],
    seo: {
      title: "WooCommerce Development",
      description:
        "WooCommerce development: custom themes, catalog architecture, plugin configuration, performance optimization, and migrations.",
    },
  },
  {
    slug: "bigcommerce-development",
    index: "01.4",
    parent: "ecommerce",
    title: "BigCommerce Development",
    tagline: "Scalable storefronts for growing catalogs.",
    summary:
      "I design and build BigCommerce storefronts for brands that need room to grow — custom Stencil themes, catalog structure, and the integrations that connect it to the rest of the stack.",
    capabilities: [
      "Stencil theme development",
      "Catalog & category structure",
      "Headless & API options",
      "App & ERP integrations",
      "B2B / wholesale setup",
      "Migration to BigCommerce",
    ],
    process: [
      { step: "Plan", detail: "Map the catalog, channels, and integration requirements." },
      { step: "Build", detail: "Develop the theme and configure the platform." },
      { step: "Integrate", detail: "Connect ERP, shipping, tax, and marketing tools." },
      { step: "Launch", detail: "Migrate cleanly and verify performance." },
    ],
    relatedProjects: [],
    seo: {
      title: "BigCommerce Development",
      description:
        "BigCommerce development: Stencil themes, catalog structure, headless options, integrations, and migrations for growing stores.",
    },
  },

  // ---- 02 / Build ----
  {
    slug: "web-design",
    index: "02.1",
    parent: "web-design-development",
    title: "Web Design",
    tagline: "Clear, credible design that converts.",
    summary:
      "Good design is a business tool. I design websites and interfaces that are clear, fast, and built around the action you want a visitor to take — from marketing sites to product pages.",
    capabilities: [
      "Marketing site design",
      "Landing page design",
      "UI / UX design",
      "Design systems",
      "Responsive & accessible layouts",
      "Brand-aligned visual design",
    ],
    process: [
      { step: "Discover", detail: "Understand the audience, message, and goal." },
      { step: "Design", detail: "Shape the layout, hierarchy, and visual system." },
      { step: "Refine", detail: "Tighten type, spacing, and interaction details." },
      { step: "Hand off", detail: "Prepare designs for a clean, faithful build." },
    ],
    relatedProjects: [],
    seo: {
      title: "Web Design",
      description:
        "Web design: marketing sites, landing pages, UI/UX, and design systems that are clear, fast, and built to convert.",
    },
  },
  {
    slug: "wordpress-development",
    index: "02.2",
    parent: "web-design-development",
    title: "WordPress Development",
    tagline: "Maintainable WordPress without the bloat.",
    summary:
      "I build clean, custom WordPress sites — bespoke themes instead of heavy page-builder stacks — so the site is fast, secure, and easy to edit. I also migrate sites off bloated builders.",
    capabilities: [
      "Custom theme development",
      "Block / Gutenberg builds",
      "Plugin audit & cleanup",
      "Performance & security",
      "Page-builder migration",
      "Ongoing maintenance",
    ],
    process: [
      { step: "Audit", detail: "Review the current theme, plugins, and performance." },
      { step: "Build", detail: "Develop a lean, custom theme." },
      { step: "Migrate", detail: "Move content cleanly and preserve SEO." },
      { step: "Maintain", detail: "Keep the site updated, fast, and secure." },
    ],
    relatedProjects: [],
    seo: {
      title: "WordPress Development",
      description:
        "WordPress development: custom themes, block builds, plugin cleanup, performance, and migration off heavy page builders.",
    },
  },

  // ---- 03 / Connect ----
  {
    slug: "email-sms-marketing",
    index: "03.1",
    parent: "marketing-systems",
    title: "Email & SMS Marketing",
    tagline: "Lifecycle programs that drive repeat revenue.",
    summary:
      "Email and SMS are the highest-ROI retention channels when they're run as a system. I build the lists, segments, and automated campaigns that turn one-time buyers into repeat customers.",
    capabilities: [
      "List growth & segmentation",
      "Welcome & abandonment flows",
      "Post-purchase & winback",
      "Campaign design & copy",
      "SMS program setup",
      "Deliverability & compliance",
    ],
    process: [
      { step: "Audit", detail: "Review current lists, flows, and performance." },
      { step: "Build", detail: "Create the core automated flows and segments." },
      { step: "Launch", detail: "Roll out campaigns and SMS touchpoints." },
      { step: "Optimize", detail: "Test and refine based on revenue per send." },
    ],
    relatedProjects: [],
    seo: {
      title: "Email & SMS Marketing",
      description:
        "Email and SMS marketing: segmentation, automated flows, campaign design, and lifecycle programs that drive repeat revenue.",
    },
  },
  {
    slug: "klaviyo-implementation",
    index: "03.2",
    parent: "marketing-systems",
    title: "Klaviyo Implementation",
    tagline: "Klaviyo set up to actually drive revenue.",
    summary:
      "I implement Klaviyo end-to-end — integration, data, flows, and templates — so it connects cleanly to your store and starts paying for itself. From new setups to rebuilding messy accounts.",
    capabilities: [
      "Klaviyo setup & integration",
      "E-commerce data & events",
      "Core flow builds",
      "Template design & coding",
      "Segment & profile strategy",
      "Account cleanup & rebuilds",
    ],
    process: [
      { step: "Connect", detail: "Integrate Klaviyo with your store and data." },
      { step: "Build", detail: "Create the essential revenue-driving flows." },
      { step: "Design", detail: "Code on-brand, high-performing templates." },
      { step: "Optimize", detail: "Refine flows and segments from real results." },
    ],
    relatedProjects: [],
    seo: {
      title: "Klaviyo Implementation",
      description:
        "Klaviyo implementation: setup, e-commerce integration, flow builds, template design, and account rebuilds that drive revenue.",
    },
  },

  // ---- 04 / Position ----
  {
    slug: "aeo-ai-search-optimization",
    index: "04.1",
    parent: "aeo",
    title: "AEO & AI Search Optimization",
    tagline: "Be the answer, not just a result.",
    summary:
      "More discovery now happens inside AI assistants and answer engines. I structure your content, schema, and technical SEO so your brand is understood, cited, and surfaced where people actually look.",
    capabilities: [
      "Answer-engine research",
      "Content structure for citation",
      "Schema & structured data",
      "Technical SEO foundations",
      "Entity & knowledge signals",
      "AI visibility measurement",
    ],
    process: [
      { step: "Research", detail: "Find the questions your audience asks AI tools." },
      { step: "Structure", detail: "Format content so answers are clear and citable." },
      { step: "Implement", detail: "Apply schema, entities, and technical SEO." },
      { step: "Measure", detail: "Track citations and visibility across answer engines." },
    ],
    relatedProjects: [],
    seo: {
      title: "AEO & AI Search Optimization",
      description:
        "Answer Engine Optimization and AI search optimization: content structure, schema, and technical SEO so your brand gets cited by AI assistants.",
    },
  },
];

export const subServiceBySlug = new Map(subServices.map((s) => [s.slug, s]));
