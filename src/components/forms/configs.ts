import type { FieldConfig } from "@/components/forms/fields";
import { BUDGET_RANGES, SERVICE_LEVELS, TRAVEL_STYLES } from "@/features/enquiry/options";

/**
 * The B2B quote request: twelve short fields, one form everywhere (the quote
 * page, B2B pages and programme pages). Five are required; the rest are
 * quick picks. Sent to the CRM, else b2b@pm-travelagency.com.
 */
export const QUOTE_FIELDS: FieldConfig[] = [
  { name: "agency", label: "Agency name", type: "text", required: true, autoComplete: "organization" },
  { name: "country", label: "Country", type: "text", required: true, autoComplete: "country-name" },
  { name: "contactName", label: "Contact person", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "whatsapp", label: "WhatsApp", type: "tel", autoComplete: "tel", placeholder: "+33 6 12 34 56 78" },
  { name: "pax", label: "Number of travellers", type: "number", required: true, min: 1 },
  { name: "dateFrom", label: "Travel dates: from", type: "date" },
  { name: "dateTo", label: "Travel dates: to", type: "date" },
  { name: "nights", label: "Number of nights", type: "number", min: 1 },
  { name: "travelStyle", label: "Travel style", type: "select", options: TRAVEL_STYLES },
  { name: "serviceLevel", label: "Hotel category", type: "select", options: SERVICE_LEVELS },
  { name: "budget", label: "Budget range", type: "select", options: BUDGET_RANGES },
  {
    name: "notes",
    label: "Special requests",
    type: "textarea",
    placeholder: "Must-dos, cities, flights, rooming, white-label documents…",
    rows: 4,
    wide: true,
  },
];

/** Same form on B2B and programme pages. */
export const QUICK_QUOTE_FIELDS = QUOTE_FIELDS;

/** The short partner application: five fields, so applying takes a minute. */
export const PARTNER_FIELDS: FieldConfig[] = [
  { name: "company", label: "Company name", type: "text", required: true, autoComplete: "organization" },
  { name: "country", label: "Country", type: "text", required: true, autoComplete: "country-name" },
  { name: "licence", label: "Licence / IATA number", type: "text", required: true },
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
  { name: "whatsapp", label: "Phone / WhatsApp", type: "tel", autoComplete: "tel" },
];

export const CONTACT_FIELDS: FieldConfig[] = [
  { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name" },
  { name: "company", label: "Company", type: "text", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", autoComplete: "tel" },
  { name: "subject", label: "Subject", type: "text", wide: true },
  { name: "message", label: "Message", type: "textarea", required: true, rows: 5 },
];

export const NEWSLETTER_FIELDS: FieldConfig[] = [
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
  { name: "company", label: "Company", type: "text", autoComplete: "organization" },
];

/** Programme PDF request (programme pages where the PDF is "on request"). */
export const PDF_REQUEST_FIELDS: FieldConfig[] = [
  { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name" },
  { name: "company", label: "Agency / company", type: "text", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "whatsapp", label: "WhatsApp", type: "tel", autoComplete: "tel" },
  { name: "message", label: "Anything we should know?", type: "textarea", rows: 3, placeholder: "Dates, pax, the market you sell to…" },
];
