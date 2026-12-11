/**
 * Client testimonials for the homepage (TestimonialsSection).
 *
 * The section stays in "Founding Hospital Onboarding Programme" mode until BOTH are true:
 *   1. SHOW_TESTIMONIALS is set to true, and
 *   2. `testimonials` has at least one entry.
 * Then it renders a testimonial grid and Review JSON-LD for search engines automatically.
 *
 * Only add real quotes from real hospitals, with written permission to publish the person's name,
 * role and hospital. Never paraphrase, combine or invent a quote, a rating or a hospital.
 *
 * Fields
 *   id            unique, stable slug                      "hospital-name-city"
 *   quote         the exact words, as approved             "…"
 *   authorName    person quoted                            "Dr. Firstname Lastname"
 *   role          their role                               "Medical Director"
 *   hospitalName  facility name                            "Hospital Name"
 *   city          one of the cities the hospital is in     "City, State"
 *   modulesUsed   module ids from MODULE_OPTIONS (src/lib/leads.js):
 *                 "HIMS" | "LIMS" | "RIS" | "Pharmacy" | "ABDM/ABHA" | "Ayushman Bharat"
 *   rating        optional whole number 1–5, only if the client gave one; omit otherwise
 *
 * Example (copy, fill with the real details, uncomment):
 *
 *   {
 *     id: "hospital-name-city",
 *     quote: "Exact approved words from the client go here.",
 *     authorName: "Dr. Firstname Lastname",
 *     role: "Medical Director",
 *     hospitalName: "Hospital Name",
 *     city: "City, State",
 *     modulesUsed: ["HIMS", "Pharmacy", "Ayushman Bharat"],
 *     rating: 5,
 *   },
 */
export const SHOW_TESTIMONIALS = false;

export const testimonials = [];

/** The entries to publish: empty unless the switch is on and there is at least one real testimonial. */
export const publishedTestimonials = SHOW_TESTIMONIALS ? testimonials : [];
