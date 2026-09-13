import { z } from "zod";
export const projectTypes = [
  "Business Website",
  "Full-Stack Application",
  "Business Automation",
  "AI Application",
  "Existing Product Improvement",
  "Other",
] as const;
export const budgetRanges = [
  "Not sure yet",
  "Under ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹1,50,000",
  "₹1,50,000+",
] as const;
export const timelines = [
  "Flexible / exploring",
  "Within a month",
  "1–3 months",
  "3+ months",
] as const;
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name (at least 2 characters).")
    .max(100, "Keep your name under 100 characters."),
  company: z
    .string()
    .trim()
    .max(150, "Keep the business name under 150 characters."),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  projectType: z.enum(projectTypes, { error: "Choose a project type." }),
  budget: z.enum(budgetRanges),
  timeline: z.enum(timelines),
  description: z
    .string()
    .trim()
    .min(30, "Add at least 30 characters about the problem and what you need.")
    .max(5000, "Keep your brief under 5,000 characters."),
  website: z.string().max(0, "This request could not be accepted."),
});
export type ContactValues = z.infer<typeof contactSchema>;
export function formatBrief(data: ContactValues) {
  return `PROJECT ENQUIRY\n\nName: ${data.name}\nBusiness: ${data.company || "Not provided"}\nEmail: ${data.email}\nProject: ${data.projectType}\nBudget: ${data.budget}\nTimeline: ${data.timeline}\n\nPROJECT BRIEF\n${data.description}`;
}
