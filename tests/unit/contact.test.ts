import { describe, it, expect } from "vitest";
import { contactSchema } from "@/lib/contact";

const base = {
  name: "Jane Founder",
  email: "jane@acme.com",
  company: "Acme",
  goal: "We need to rebuild our Shopify store and connect it to our CRM.",
  services: ["E-commerce"],
  budget: "$15k – $50k",
  timing: "1–3 months",
  referral: "LinkedIn",
  website: "",
};

describe("contactSchema", () => {
  it("accepts a valid submission", () => {
    expect(contactSchema.safeParse(base).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...base, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a too-short goal", () => {
    expect(contactSchema.safeParse({ ...base, goal: "hi" }).success).toBe(false);
  });

  it("rejects a too-short name", () => {
    expect(contactSchema.safeParse({ ...base, name: "J" }).success).toBe(false);
  });

  it("rejects when honeypot is filled (spam)", () => {
    expect(contactSchema.safeParse({ ...base, website: "http://spam.example" }).success).toBe(false);
  });

  it("allows optional fields to be empty", () => {
    const r = contactSchema.safeParse({ ...base, company: "", budget: "", timing: "", referral: "" });
    expect(r.success).toBe(true);
  });
});
