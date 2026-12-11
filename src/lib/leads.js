/**
 * Demo-request / enquiry schema shared by the browser form and POST /api/demo-request.
 * Validation lives here once, so the client and the server can never disagree about what is valid.
 * Plain JS with no browser- or Node-only APIs: safe to import from both sides.
 */

export const MODULE_OPTIONS = [
  { id: "HIMS", label: "HIMS (OPD, IPD, billing)" },
  { id: "LIMS", label: "Pathology lab (LIMS)" },
  { id: "RIS", label: "Radiology (RIS)" },
  { id: "Pharmacy", label: "Pharmacy" },
  { id: "ABDM/ABHA", label: "ABDM / ABHA" },
  { id: "Ayushman Bharat", label: "Ayushman Bharat (PM-JAY / NHCX)" },
];
export const MODULE_IDS = MODULE_OPTIONS.map((m) => m.id);

export const CITY_OPTIONS = [
  { id: "Mumbai", label: "Mumbai / MMR" },
  { id: "Noida", label: "Noida / Delhi NCR" },
  { id: "Bihar", label: "Bihar" },
  { id: "Other", label: "Other city" },
];
export const CITY_IDS = CITY_OPTIONS.map((c) => c.id);

export const FACILITY_OPTIONS = ["Multi-speciality hospital", "Nursing home", "Clinic / polyclinic", "Diagnostic lab / imaging centre", "Pharmacy"];
export const BED_OPTIONS = ["No beds (OPD only)", "1–25 beds", "26–50 beds", "51–100 beds", "100+ beds"];
export const TIME_OPTIONS = [
  { id: "Morning", label: "Morning (10 AM – 1 PM)" },
  { id: "Afternoon", label: "Afternoon (1 – 5 PM)" },
  { id: "Evening", label: "Evening (5 – 8 PM)" },
];
export const TIME_IDS = TIME_OPTIONS.map((t) => t.id);
export const TOPIC_OPTIONS = ["Pricing & plans", "Product question", "Support (existing customer)", "Partnership", "Something else"];
export const REQUEST_TYPES = ["demo", "inquiry"];

export const LIMITS = { name: 80, hospitalName: 120, city: 80, email: 120, notes: 1500, sourcePage: 200, utm: 100 };

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

/** "+91 98765-43210", "098765 43210", "919876543210" -> "9876543210"; anything else -> null. */
export function normalizeIndianMobile(input) {
  const digits = String(input ?? "").replace(/\D/g, "");
  const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
  return /^[6-9]\d{9}$/.test(local) ? local : null;
}

/** Trim, drop control characters (keeps newlines when multiline), collapse runs of spaces, cap length. */
export function cleanText(value, max, { multiline = false } = {}) {
  if (typeof value !== "string") return "";
  const stripped = value.replace(multiline ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, " ");
  const collapsed = multiline
    ? stripped.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n")
    : stripped.replace(/\s+/g, " ");
  return collapsed.trim().slice(0, max);
}

/**
 * Validate a lead. Returns `{ data, errors }`: `data` is the cleaned lead (safe to store or email),
 * `errors` maps field name -> message and is empty when the lead is valid.
 */
export function validateLead(raw = {}) {
  const requestType = REQUEST_TYPES.includes(raw.requestType) ? raw.requestType : "demo";
  const isDemo = requestType === "demo";

  // The form sends `cityChoice` (Mumbai | Noida | Bihar | Other) plus free-text `city` for "Other".
  // Other API clients may send only `city`; map it onto a choice so both shapes validate the same way.
  const otherCity = cleanText(raw.city, LIMITS.city);
  let cityChoice = CITY_IDS.includes(raw.cityChoice) ? raw.cityChoice : "";
  if (!cityChoice && otherCity) cityChoice = CITY_IDS.includes(otherCity) && otherCity !== "Other" ? otherCity : "Other";
  const city = cityChoice && cityChoice !== "Other" ? cityChoice : otherCity;

  const mobile = normalizeIndianMobile(raw.phone);
  const modules = Array.isArray(raw.modules) ? MODULE_IDS.filter((id) => raw.modules.includes(id)) : [];
  const sourcePage = cleanText(raw.sourcePage, LIMITS.sourcePage);
  const utm = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const v = cleanText(raw.utm?.[key], LIMITS.utm);
    if (v) utm[key] = v;
  }

  const data = {
    requestType,
    name: cleanText(raw.name, LIMITS.name),
    hospitalName: cleanText(raw.hospitalName, LIMITS.hospitalName),
    phone: mobile ? `+91${mobile}` : "",
    email: cleanText(raw.email, LIMITS.email).toLowerCase(),
    cityChoice,
    city,
    facilityType: FACILITY_OPTIONS.includes(raw.facilityType) ? raw.facilityType : "",
    bedCount: BED_OPTIONS.includes(raw.bedCount) ? raw.bedCount : "",
    modules,
    preferredTime: TIME_IDS.includes(raw.preferredTime) ? raw.preferredTime : "",
    topic: TOPIC_OPTIONS.includes(raw.topic) ? raw.topic : "",
    notes: cleanText(raw.notes, LIMITS.notes, { multiline: true }),
    sourcePage: sourcePage.startsWith("/") ? sourcePage.replace(/[^\w\-/.#]/g, "") : "/",
    utm,
  };

  const errors = {};
  if (data.name.length < 2) errors.name = "Please enter your name";
  if (data.hospitalName.length < 2) errors.hospitalName = "Please enter your hospital or organisation";
  if (!mobile) errors.phone = "Enter a valid 10-digit Indian mobile number";
  if (data.email && !EMAIL_RE.test(data.email)) errors.email = "Enter a valid email address";
  if (isDemo) {
    if (!cityChoice) errors.cityChoice = "Select where your hospital is";
    else if (cityChoice === "Other" && otherCity.length < 2) errors.city = "Please enter your city";
    if (!data.facilityType) errors.facilityType = "Select your facility type";
    if (modules.length === 0) errors.modules = "Pick at least one module";
  } else {
    if (!data.topic) errors.topic = "Choose what your question is about";
    if (data.notes.length < 10) errors.notes = "Tell us a little more (at least 10 characters)";
  }

  return { data, errors };
}

/** Human labels for emails and messages. */
export const moduleLabel = (id) => MODULE_OPTIONS.find((m) => m.id === id)?.label ?? id;
export const timeLabel = (id) => TIME_OPTIONS.find((t) => t.id === id)?.label ?? id;
