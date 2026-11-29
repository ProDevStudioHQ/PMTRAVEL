import "server-only";
import { z } from "zod";
import { ANNUAL_PAX, BUSINESS_TYPES, QUOTE_DESTINATIONS, SERVICE_LEVELS, TRAVEL_STYLES } from "./options";

const req = (label: string, max = 200) =>
  z.string().trim().min(2, `Enter ${label}.`).max(max, `Keep ${label} under ${max} characters.`);
const opt = (max = 500) => z.string().trim().max(max).optional().or(z.literal(""));
/** A CRM programme slug carried in a hidden field. */
const slug = z.string().trim().regex(/^[a-z0-9-]{0,160}$/, "Invalid programme.").optional().or(z.literal(""));
const email = z.string().trim().toLowerCase().email("Enter a valid email address, like name@agency.com.").max(320);
const phone = z
  .string()
  .trim()
  .max(40)
  .regex(/^[+()\d\s.-]*$/, "Use digits, spaces and + only.")
  .optional()
  .or(z.literal(""));

export const quoteSchema = z.object({
  agency: req("your agency name"),
  country: req("your country", 100),
  businessType: z.enum(BUSINESS_TYPES).optional().or(z.literal("")),
  contactName: req("a contact name"),
  email,
  whatsapp: phone,
  dateFrom: opt(20),
  dateTo: opt(20),
  pax: z.coerce.number({ message: "Enter the number of travellers." }).int().min(1, "Enter at least 1 traveller.").max(5000),
  nights: z.string().trim().regex(/^d{0,3}$/, "Enter a number of nights.").optional().or(z.literal("")),
  travelStyle: z.enum(TRAVEL_STYLES).optional().or(z.literal("")),
  serviceLevel: z.enum(SERVICE_LEVELS).optional().or(z.literal("")),
  destinations: z.array(z.enum(QUOTE_DESTINATIONS)).max(QUOTE_DESTINATIONS.length).default([]),
  // A range from the list; older free-text values still pass.
  budget: opt(100),
  notes: opt(4000),
  product: opt(200),
  programmeSlug: slug,
});

export const partnerSchema = z.object({
  company: req("your company name"),
  country: req("your country", 100),
  // The short application asks only for company, country, email and phone; the rest is optional.
  businessType: z.enum(BUSINESS_TYPES, { message: "Choose a type of business." }).optional().or(z.literal("")),
  website: opt(300),
  licence: opt(100), // no longer asked; kept so older submissions still validate
  contactName: opt(200),
  email,
  whatsapp: phone,
  markets: opt(300),
  annualPax: z.enum(ANNUAL_PAX).optional().or(z.literal("")),
  message: opt(4000),
});

export const contactSchema = z.object({
  name: req("your name"),
  company: opt(200),
  email,
  phone,
  subject: opt(200),
  message: z.string().trim().min(10, "Tell us a little more (10 characters or more).").max(4000),
});

export const newsletterSchema = z.object({
  email,
  company: opt(200),
});

export const pdfRequestSchema = z.object({
  name: req("your name"),
  company: opt(200),
  email,
  whatsapp: phone,
  message: opt(2000),
  product: opt(200),
  programmeSlug: slug,
});

export const SCHEMAS = { quote: quoteSchema, partner: partnerSchema, contact: contactSchema, newsletter: newsletterSchema, pdf: pdfRequestSchema } as const;
