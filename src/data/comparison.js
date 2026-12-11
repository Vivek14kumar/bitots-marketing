/** Comparison data shared by the desktop table and the mobile tabbed cards. */

export const SOLUTIONS = [
  { id: "bitots", name: "Bitots Unified HIMS", short: "Bitots", recommended: true },
  { id: "legacy", name: "Legacy Desktop / Local Software", short: "Legacy Desktop" },
  { id: "fragmented", name: "Fragmented Multi-Vendor Tools", short: "Multi-Vendor" },
];

// s: "yes" | "partial" | "no"
export const CRITERIA = [
  {
    title: "Unified HIMS + LIMS + RIS + Pharmacy in one system",
    bitots: { s: "yes", note: "One database, one login, one patient timeline" },
    legacy: { s: "partial", note: "Modules sold separately; data synced manually" },
    fragmented: { s: "no", note: "3–4 vendors and duplicate entry across departments" },
  },
  {
    title: "Built-in ABDM (M1/M2/M3) & ABHA workflows",
    bitots: { s: "yes", note: "ABHA creation, linking, Scan & Share and PHR push built in" },
    legacy: { s: "no", note: "Rarely updated for ABDM; costly custom add-ons" },
    fragmented: { s: "partial", note: "Some tools support ABHA, others don't" },
  },
  {
    title: "Ayushman Bharat (PM-JAY) & NHCX claims readiness",
    bitots: { s: "yes", note: "Package billing, pre-auth tracking, NHCX-ready claim data" },
    legacy: { s: "no", note: "Manual paperwork and portal re-entry" },
    fragmented: { s: "partial", note: "Separate claims tool, not linked to billing" },
  },
  {
    title: "Real-time billing leakage & refund audit trail",
    bitots: { s: "yes", note: "Central ledger with user-level audit for every refund" },
    legacy: { s: "partial", note: "Basic bill edits with weak audit logs" },
    fragmented: { s: "no", note: "Each department bills separately — leakage is hard to trace" },
  },
  {
    title: "Thermal (80mm) + A5/A4 print & WhatsApp sharing",
    bitots: { s: "yes", note: "All print formats plus one-tap WhatsApp / PDF sharing" },
    legacy: { s: "partial", note: "Fixed formats; WhatsApp means manual forwarding" },
    fragmented: { s: "partial", note: "Inconsistent formats across tools" },
  },
  {
    title: "Mobile access for hospital owners & doctors",
    bitots: { s: "yes", note: "Secure dashboards on any phone, anywhere" },
    legacy: { s: "no", note: "Tied to computers inside the hospital" },
    fragmented: { s: "partial", note: "Separate apps and logins per vendor" },
  },
  {
    title: "Setup speed & staff training simplicity",
    bitots: { s: "yes", note: "Guided onboarding, data migration and staff training" },
    legacy: { s: "partial", note: "Long installs, server upkeep and a dated interface" },
    fragmented: { s: "no", note: "Staff must learn several different systems" },
  },
  {
    title: "Transparent pricing & dedicated Indian support",
    bitots: { s: "yes", note: "Clear plans, plus an on-ground team in Mumbai, Noida and Bihar" },
    legacy: { s: "partial", note: "AMC renewals and paid version upgrades" },
    fragmented: { s: "no", note: "Multiple contracts and vendors blaming each other" },
  },
];

export const STATUS_LABEL = { yes: "Fully supported", partial: "Partial / limited", no: "Not supported" };
