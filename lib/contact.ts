import { z } from "zod";

/** Project inquiry form — server-validated with Zod. */
export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(120),
  email: z.string().email("Please enter a valid email address.").max(200),
  company: z.string().max(160).optional().or(z.literal("")),
  goal: z.string().min(10, "Tell me a little more about what you're trying to accomplish.").max(5000),
  services: z.array(z.string()).max(12).default([]),
  budget: z.string().max(60).optional().or(z.literal("")),
  timing: z.string().max(60).optional().or(z.literal("")),
  referral: z.string().max(160).optional().or(z.literal("")),
  // Spam protection — honeypot is validated in the route (silently), not here,
  // so bots get a 200 instead of a validation error that would tip them off.
  website: z.string().optional(),
  ts: z.string().optional(), // form render timestamp (ms since epoch)
});
export type ContactInput = z.infer<typeof contactSchema>;

export const BUDGET_RANGES = ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+", "Not sure yet"] as const;
export const TIMING_OPTIONS = ["ASAP", "1–3 months", "3–6 months", "Flexible"] as const;
export const SERVICE_OPTIONS = [
  "E-commerce",
  "Web design & development",
  "CRM & automation",
  "AEO & SEO",
  "Branding & design",
  "Not sure",
] as const;
