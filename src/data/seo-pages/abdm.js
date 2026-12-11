import { FilePlus2, Fingerprint, Link2, ScanQrCode, Stethoscope } from "lucide-react";
import { SCREENS } from "@/data/screenshots";
import { BOOK_DEMO_HREF } from "@/lib/siteConfig";

const abha = SCREENS.find((s) => s.id === "abha");
const scanShare = SCREENS.find((s) => s.id === "scan-share");

export const abdmPage = {
  path: "/solutions/abdm-integration",
  attribution:
    "ABDM, ABHA, and Ayushman Bharat (PM-JAY) are initiatives of the National Health Authority (NHA), Government of India. Bitots provides compliant hospital management workflows.",
  theme: "abdm",
  crumb: "ABDM & ABHA",
  meta: {
    title: "ABDM & ABHA Integration for Hospitals — M1, M2, M3 | Bitots",
    description:
      "ABHA creation and verification with Aadhaar or mobile OTP, Scan & Share OPD tokens, and the ABDM M1, M2 and M3 workflows — HIP record linking and HIU consented access — with HFR and HPR details, inside Bitots HIMS.",
    keywords: [
      "ABDM integration",
      "ABHA integration software",
      "ABDM M1 M2 M3",
      "ABHA ID creation software",
      "Scan and Share ABDM",
      "HIP HIU integration",
      "HFR HPR hospital software",
      "ABDM compliant hospital software",
      "Ayushman Bharat Digital Mission software",
    ],
  },
  hero: {
    eyebrow: "Solution · ABDM & ABHA",
    title: "ABDM and ABHA at the registration desk, without slowing the queue",
    lead: "Bitots builds the Ayushman Bharat Digital Mission workflows into the screens your reception and doctors already use: ABHA creation and verification, Scan & Share tokens, linking your records to the patient's ABHA, and viewing records a patient consents to share.",
    facts: [
      { label: "Milestones", value: "M1 · M2 · M3" },
      { label: "Registries", value: "HFR (facility) · HPR (professionals)" },
      { label: "Where it happens", value: "Registration · OPD · IPD · Lab" },
    ],
  },
  shots: [
    { image: abha.image, alt: abha.alt, caption: "ABHA Verify & Create: Aadhaar OTP in four steps, opened from registration." },
    { image: scanShare.image, alt: scanShare.alt, caption: "Scan & Share, ABHA link and consent requests, and online registrations in one menu." },
  ],
  workflow: {
    eyebrow: "At the hospital",
    title: "A patient's ABDM journey through Bitots",
    lead: "Each ABDM step sits inside a task the staff already do, so compliance does not add a separate counter or a separate login.",
    steps: [
      {
        icon: ScanQrCode,
        title: "Arrival with Scan & Share",
        body: "The patient scans the hospital's ABDM QR code with an ABHA app and shares their profile. Bitots receives the details, issues a token and puts the patient in the queue — no re-typing at the counter.",
        detail: "Scan & Share · token",
      },
      {
        icon: Fingerprint,
        title: "ABHA at registration",
        body: "A patient without ABHA can have one created with Aadhaar OTP from the registration form, after their consent is recorded. An existing ABHA is verified by OTP and saved with the registration.",
        detail: "Create · verify · save ABHA",
      },
      {
        icon: Stethoscope,
        title: "Consultation with earlier records",
        body: "With the patient's consent, the doctor can request records from other ABDM-connected providers and view them for the period the patient approves.",
        detail: "M3 · consented access",
      },
      {
        icon: FilePlus2,
        title: "Records created as part of care",
        body: "Prescriptions, lab reports and discharge summaries are created in Bitots during normal work — nothing extra to fill for ABDM.",
        detail: "Prescription · lab report · discharge",
      },
      {
        icon: Link2,
        title: "Linked to the patient's ABHA",
        body: "These records are linked to the patient's ABHA as care contexts, so the patient sees them in their PHR app and can share them with another provider by consent.",
        detail: "M2 · care-context linking",
      },
    ],
  },
  specs: {
    eyebrow: "What's included",
    title: "ABDM features across the hospital",
    groups: [
      {
        title: "ABHA",
        items: [
          "Create a 14-digit ABHA number with Aadhaar OTP",
          "Verify an existing ABHA with Aadhaar or mobile OTP",
          "ABHA number and ABHA address saved on registration",
          "Patient consent recorded before OTP",
        ],
      },
      {
        title: "Scan & Share",
        items: [
          "Hospital ABDM QR for registration",
          "Patient profile received from the ABHA app",
          "Token issued and queue updated",
        ],
      },
      {
        title: "Linking & sharing (HIP)",
        items: [
          "Visits and reports linked as care contexts",
          "Link requests from patients shown at the desk",
          "Records shared only with patient consent",
        ],
      },
      {
        title: "Consented access (HIU)",
        items: [
          "Consent requests for a patient's records",
          "Records from other providers viewed in Bitots",
          "Access limited to the consented period and types",
        ],
      },
      {
        title: "Registries",
        items: [
          "HFR facility ID stored in Bitots",
          "Doctors' HPR IDs on their profiles",
        ],
      },
      {
        title: "With Ayushman Bharat",
        items: [
          "ABHA on PM-JAY case records",
          "Same documents for the claim and the health record",
          "Claim data structured for NHCX",
        ],
      },
    ],
  },
  milestones: {
    eyebrow: "ABDM explained",
    title: "Milestones M1, M2, M3 and the two registries",
    lead: "The National Health Authority defines ABDM integration in stages. Here is what each one means for a hospital, and where it lives in Bitots.",
    aside: {
      label: "milestones and registries, each mapped to where it lives in Bitots",
      links: [{ href: BOOK_DEMO_HREF, label: "See M1–M3 in a live demo" }],
    },
    rows: [
      {
        key: "M1",
        tag: "ABHA",
        progress: { filled: 1, of: 3 },
        title: "ABHA creation and verification",
        body: "Create a 14-digit ABHA number for a patient with Aadhaar OTP, or verify an existing ABHA with Aadhaar or mobile OTP, and keep the ABHA number and address on the patient's registration.",
        inBitots: "ABHA (OTP) on the registration form and the ABHA Verify & Create dialog.",
      },
      {
        key: "M2",
        tag: "HIP",
        progress: { filled: 2, of: 3 },
        title: "Health Information Provider (HIP)",
        body: "The hospital links the records it creates — prescriptions, lab reports, discharge summaries — to the patient's ABHA, and shares them with the patient's PHR app or another provider when the patient consents.",
        inBitots: "Visits and reports link from the patient's record; link requests appear on the registration desk.",
      },
      {
        key: "M3",
        tag: "HIU",
        progress: { filled: 3, of: 3 },
        title: "Health Information User (HIU)",
        body: "With the patient's consent, the hospital requests and views the patient's records held by other ABDM-connected providers, for the record types and period the patient approves.",
        inBitots: "Consent requests from the patient's record; approved records open in Bitots.",
      },
      {
        key: "HFR",
        title: "Health Facility Registry",
        body: "The national registry of health facilities. Your hospital's HFR ID identifies it in ABDM transactions such as linking records and Scan & Share.",
        inBitots: "The HFR facility ID is stored in the hospital's settings.",
      },
      {
        key: "HPR",
        title: "Healthcare Professionals Registry",
        body: "The national registry of doctors and other professionals. Registered IDs identify who created a record.",
        inBitots: "Each doctor's HPR ID is kept on their profile.",
      },
    ],
    footnote:
      "Registration on HFR and HPR is done by the facility and by each professional on the ABDM portals. ABDM, ABHA, HFR and HPR are run by the National Health Authority, Government of India.",
  },
  beforeAfter: {
    eyebrow: "In practice",
    title: "How ABDM fits the queue instead of slowing it",
    rows: [
      {
        before: "ABHA creation happens at a separate counter or on a separate portal.",
        after: "Reception creates or verifies ABHA from the registration form, in the same visit.",
      },
      {
        before: "Patients spell out names, ages and addresses at a crowded counter.",
        after: "Scan & Share fills the patient's details from their ABHA profile.",
      },
      {
        before: "Doctors cannot see reports from the hospital the patient visited last month.",
        after: "With consent, earlier records from ABDM-connected providers open in Bitots.",
      },
      {
        before: "Discharge summaries and lab reports live only on paper in the patient's file.",
        after: "Linked records reach the patient's ABHA app and travel with them.",
      },
    ],
  },
  faqTitle: "ABDM and ABHA: common questions",
  faqs: [
    {
      q: "What are ABDM milestones M1, M2 and M3?",
      a: "They are the integration stages defined by the National Health Authority. M1 covers ABHA creation and verification. M2 makes a facility a Health Information Provider (HIP) that links its records to patients' ABHA and shares them with consent. M3 makes it a Health Information User (HIU) that can request and view records from other providers with the patient's consent.",
    },
    {
      q: "Can reception create an ABHA for a patient who doesn't have one?",
      a: "Yes. From the registration form, staff open ABHA Verify & Create and create an ABHA with Aadhaar OTP after recording the patient's consent. If the patient's mobile number is not the one linked to Aadhaar, it is verified with its own OTP.",
    },
    {
      q: "How does Scan & Share work at the counter?",
      a: "The hospital displays its ABDM QR code at registration. The patient scans it with an ABHA app and shares their profile; Bitots receives the details, issues a token and adds the patient to the queue without re-typing their demographics.",
    },
    {
      q: "Do we need to register on HFR and HPR?",
      a: "Yes. ABDM integration needs the facility registered on the Health Facility Registry and doctors on the Healthcare Professionals Registry. These registrations are made on the ABDM portals; Bitots stores your HFR facility ID and each doctor's HPR ID.",
    },
    {
      q: "Is patient data shared without consent?",
      a: "No. Health records are shared through ABDM only after the patient gives consent, and only for the record types and period they approve.",
    },
  ],
  related: ["/solutions/ayushman-bharat", "/products/hims", "/products/lims", "/products/pharmacy"],
  demo: {
    module: "ABDM/ABHA",
    title: "See ABDM working at a registration desk",
    lead: "A 30-minute walkthrough on a call, or at your hospital in Mumbai, Noida or Bihar. No obligation.",
    agenda: [
      "ABHA creation with Aadhaar OTP and verification of an existing ABHA",
      "Scan & Share: QR to token to queue",
      "Linking a lab report and a discharge summary to ABHA (M2)",
      "A consent request for earlier records (M3)",
      "Where your HFR and HPR IDs fit",
    ],
  },
  schema: {
    name: "ABDM and ABHA integration in Bitots HIMS",
    serviceType: "ABDM / ABHA integration for hospitals",
    audience: "Hospitals, nursing homes, clinics and diagnostic labs in India",
  },
};
