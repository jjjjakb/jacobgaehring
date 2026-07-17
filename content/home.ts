/**
 * Static data for the homepage scenes. Kept separate from components so the
 * choreography reads from a single, editable source.
 */

export const PRACTICE_VERBS = [
  { verb: "THINK", detail: "Define the objective, audience, constraints, and measurement plan." },
  { verb: "DESIGN", detail: "Shape the message, interface, journey, and visual system." },
  { verb: "BUILD", detail: "Create the website, campaign, integration, or operational workflow." },
  { verb: "CONNECT", detail: "Link platforms, CRM data, automation, and customer touchpoints." },
  { verb: "IMPROVE", detail: "Use performance data and real behavior to refine the system." },
] as const;

export const TOOL_INDEX: { category: string; items: string[] }[] = [
  {
    category: "COMMERCE",
    items: ["Shopify", "WooCommerce", "BigCommerce", "Magento"],
  },
  {
    category: "CUSTOMER & MARKETING SYSTEMS",
    items: ["Zoho CRM", "Zoho Creator", "Zoho FSM", "Zoho Analytics", "Zoho Catalyst", "Deluge", "REST APIs", "Klaviyo"],
  },
  {
    category: "DESIGN & DEVELOPMENT",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Python", "WordPress", "Figma", "Adobe Creative Cloud"],
  },
];

export const HERO_META = ["DIGITAL STRATEGY", "E-COMMERCE", "SYSTEMS", "DESIGN", "DEVELOPMENT"] as const;
