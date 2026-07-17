import type { Settings } from "../lib/schemas";

/**
 * Global settings — single editable source for identity, contact, availability,
 * and navigation. Location and availability are editable fields (verified
 * before launch); they are NOT hard-coded across templates.
 */
export const settings: Settings = {
  name: "Jacob Gaehring",
  role: "Digital Strategy · E-commerce · Systems · Design · Development",
  tagline: "Strategy into systems.",
  // Editable: confirmed location before launch (do not assume Portland).
  location: "Portland, Oregon",
  // Editable: current availability status shown in the hero and contact.
  availability: "Available for new projects",
  email: "hello@jacobgaehring.com",
  bookingUrl: "https://cal.com/jacobgaehring",
  linkedinUrl: "https://www.linkedin.com/in/jacobgaehring",
  resumeUrl: "/Jacob-Gaehring-Resume.pdf",
  yearsExperience: 8,
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
  ],
  footerNote: "Strategy into systems. Designed and built by Jacob Gaehring.",
  clients: [
    "Teton Gravity Research",
    "Payless ShoeSource",
    "Sweet Life Cake Supply",
    "Tot Talk",
    "Justin Jesso",
    "Palm Tree Crew",
    "Del Toro Footwear",
    "Blu Scarpa",
  ],
};
